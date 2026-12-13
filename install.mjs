#!/usr/bin/env node
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import { readdirSync, cpSync, existsSync, lstatSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs'
import { homedir, tmpdir } from 'node:os'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const sources = JSON.parse(readFileSync(join(here, 'sources.json')))
const home = homedir()
const shared = join(home, '.agents/skills')
const hosts = [
  ['Codex', process.env.CODEX_HOME || join(home, '.codex')],
  ['Claude Code', process.env.CLAUDE_CONFIG_DIR || join(home, '.claude')],
  ['Antigravity CLI', join(home, '.gemini/config')],
  ['Pi', process.env.PI_CODING_AGENT_DIR || join(home, '.pi/agent')]
]
const targets = new Map()
for (const [host, root] of hosts) {
  if (!existsSync(root)) continue
  const dir = join(root, 'skills')
  targets.set(existsSync(dir) ? realpathSync(dir) : dir, host)
}
if (!targets.size) targets.set(shared, 'Shared')
const exists = path => !!lstatSync(path, { throwIfNoEntry: false })
const names = ['research', ...Object.values(sources).flatMap(s => Object.keys(s.skills))]
if (new Set(names).size !== 34 || names.length !== 34) throw Error('Invalid collection')
const fallback = existsSync(shared) ? realpathSync(shared) : shared
const jobs = []
for (const [dir, host] of targets) {
  const roots = [dir]
  if (['Pi', 'Codex'].includes(host)) {
    roots.push(fallback)
    if (dir !== fallback && targets.has(fallback)) continue
  }
  const missing = names.filter(n => !roots.some(root => exists(join(root, n)) ||
    (n === 'autoresearch' && exists(join(root, '0-autoresearch-skill')))))
  console.log(host, dir, '—', missing.length, 'new,', names.length - missing.length, 'preserved')
  if (missing.length) jobs.push({dir, host, missing})
}

const run = promisify(execFile)
async function fetchSource(temp, repo, {commit, skills}) {
  const dest = join(temp, repo)
  mkdirSync(dest, {recursive:true})
  const git = (...args) => run('git', args, {cwd:dest, env:{...process.env, GIT_TERMINAL_PROMPT:'0'}})
  await git('init','-q')
  await git('remote','add','origin','https://github.com/'+repo+'.git')
  await git('fetch','--quiet','--depth=1','--filter=blob:none','origin',commit)
  const paths = Object.values(skills)
  if (skills['research-lit']) {
    paths.push(...paths.map(p => p.replace('skills/', 'skills/skills-codex/')),
      'tools','skills/shared-references','skills/skills-codex/shared-references')
  }
  if (paths.includes('.')) paths.splice(0, paths.length, 'assets','examples','references','scripts')
  await git('sparse-checkout','set','--cone',...paths)
  await git('checkout','-q','--detach',commit)
  if ((await git('rev-parse','HEAD')).stdout.trim() !== commit) throw Error('Unexpected revision for '+repo)
}

function copy(src, dst) {
  cpSync(src, dst, {recursive:true, errorOnExist:true, force:false,
    filter: p => !['.git','.github','.env.example','install.sh','install.ps1'].includes(p.split(/[\\/]/).pop())})
}
function install(temp, {dir, host, missing}) {
  const codex = host === 'Codex'
  const pending = []
  const extra = []
  for (const [repo, {commit, skills}] of Object.entries(sources)) {
    const root = join(temp, repo)
    const aris = !!skills['research-lit']
    const base = aris && codex ? join(root,'skills/skills-codex') : join(root,'skills')
    const cache = join(home,'.local/share/fang-skills',commit)
    if (aris && Object.keys(skills).some(n => missing.includes(n))) {
      extra.push([join(base,'shared-references'),join(dir,'shared-references')],
        [join(root,'tools'),join(cache,'tools')])
    }
    for (const [name, path] of Object.entries(skills)) {
      if (!missing.includes(name)) continue
      const src = aris ? join(base,name) : join(root,path)
      const text = readFileSync(join(src,'SKILL.md'),'utf8')
      if (!new RegExp('^name: *["\x27]?'+name+'["\x27]? *$', 'm').test(text)) throw Error('Unexpected skill '+name)
      pending.push([src,name,aris ? cache : null,root])
    }
  }
  if (missing.includes('research')) pending.push([join(here,'skills/research'),'research',null,here])
  for (const [src,dst] of extra) if (!exists(dst)) copy(src,dst)
  for (const [src,name,cache,root] of pending) {
    const dst = join(dir,name)
    if (exists(dst)) continue
    mkdirSync(dir,{recursive:true})
    mkdirSync(dst)
    try {
      for (const entry of readdirSync(src)) copy(join(src,entry), join(dst,entry))
      for (const license of ['LICENSE','LICENSE.md']) {
        if (exists(join(root,license)) && !exists(join(dst,license))) copy(join(root,license),join(dst,license))
      }
      const file = join(dst,'SKILL.md')
      let text = readFileSync(file,'utf8').replace(/^allowed-tools:.*$/gm,'')
      if (cache) text = text.replaceAll('../../shared-references/', '../shared-references/')
        .replace(/\n---\r?\n/, end => end+'\nUse ARIS_REPO='+cache+' for helper lookup unless configured by the project. Use native host tools. Report unavailable reviewers.\n')
      if (['run-experiment','peer-review','rebuttal'].includes(name)) {
        if (!/^disable-model-invocation:/m.test(text)) text = text.replace(/^---\r?\n/, '---\ndisable-model-invocation: true\n')
        if (codex) {
          const policy = join(dst,'agents/openai.yaml')
          mkdirSync(dirname(policy),{recursive:true})
          if (!exists(policy)) writeFileSync(policy,'policy:\n  allow_implicit_invocation: false\n')
        }
      }
      writeFileSync(file,text)
    } catch (e) { rmSync(dst,{recursive:true,force:true}); throw e }
  }
}

if (jobs.length) {
  const temp = mkdtempSync(join(tmpdir(),'fang-skills-'))
  try {
    console.log('Fetching pinned skills from GitHub…')
    const needed = Object.entries(sources).filter(([,s]) =>
      jobs.some(job => job.missing.some(name => Object.hasOwn(s.skills, name))))
    const results = await Promise.allSettled(needed.map(([repo,s]) => fetchSource(temp,repo,s)))
    for (const result of results) if (result.status === 'rejected') throw result.reason
    for (const job of jobs) install(temp, job)
    console.log('Installed. Restart your agent to refresh skills.')
  } finally { rmSync(temp,{recursive:true,force:true}) }
}
