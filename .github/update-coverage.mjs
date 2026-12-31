// Recomputes translation coverage against the latest English Orca catalog and
// refreshes the README badge and Cakupan section.
import fs from 'node:fs'

const ORCA_REPO = 'stablyai/orca'
const README = 'README.md'
const ENGLISH_PATH = 'src/renderer/src/i18n/locales/en.json'
const PROTECTED_COPY_PATH = 'src/shared/plugins/languages/protected-copy-keys.json'
const CHROME_PATH = 'src/shared/plugins/languages/plugin-translatable-chrome.ts'
const PROTECTED_TRANSLATION_ROOT = 'auto.components.settings.'
const PLURAL_SUFFIX = /_(?:zero|one|two|few|many|other)$/

// The language picker lists every language in its own script, so those strings
// stay English in this pack.
const SKIP_PATHS = [
  /^settings\.appearance\.language\.(?!title$|description$)/,
  /^languages\./
]

const headers = {
  Accept: 'application/vnd.github+json',
  'User-Agent': 'orca-indonesian-plugin-coverage'
}
if (process.env.GITHUB_TOKEN) {
  headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`
}

async function fetchText(url) {
  const response = await fetch(url, { headers })
  if (!response.ok) {
    throw new Error(`Failed to fetch ${url}: ${response.status} ${response.statusText}`)
  }
  return response.text()
}

async function resolveOrcaRef() {
  const override = process.env.ORCA_REF?.trim()
  if (override) return override
  const release = JSON.parse(
    await fetchText(`https://api.github.com/repos/${ORCA_REPO}/releases/latest`)
  )
  if (typeof release.tag_name !== 'string' || !release.tag_name) {
    throw new Error('Latest Orca release has no tag name')
  }
  return release.tag_name
}

async function fetchOrcaFile(ref, path) {
  return fetchText(`https://raw.githubusercontent.com/${ORCA_REPO}/${ref}/${path}`)
}

function flattenStrings(value, prefix = '', out = new Map()) {
  for (const [key, child] of Object.entries(value)) {
    const path = prefix ? `${prefix}.${key}` : key
    if (typeof child === 'string') {
      out.set(path, child)
    } else if (child && typeof child === 'object' && !Array.isArray(child)) {
      flattenStrings(child, path, out)
    }
  }
  return out
}

function parseChromeExceptions(source) {
  const start = source.indexOf('new Set([')
  const end = source.indexOf('])', start)
  if (start === -1 || end === -1) {
    throw new Error('Could not find the translatable plugin chrome set')
  }
  const body = source.slice(start, end)
  return new Set([...body.matchAll(/^\s*'([^']+)',?\s*$/gm)].map((match) => match[1]))
}

function makePathPolicy(protectedCopy, chrome) {
  const protectedKeys = new Set(protectedCopy.keys)
  const protectedPrefixes = protectedCopy.prefixes ?? []

  function isProtectedCopyPath(path) {
    let candidate = path
    while (candidate) {
      if (protectedPrefixes.some((prefix) => candidate.startsWith(prefix))) return true
      if (
        protectedKeys.has(candidate) ||
        (candidate.includes('_') && protectedKeys.has(candidate.replace(PLURAL_SUFFIX, '')))
      ) {
        return true
      }
      const dot = candidate.lastIndexOf('.')
      candidate = dot === -1 ? '' : candidate.slice(0, dot)
    }
    return false
  }

  return function isProtectedPath(path) {
    if (isProtectedCopyPath(path)) return true
    if (!path.startsWith(PROTECTED_TRANSLATION_ROOT)) return false
    if (chrome.has(path)) return false
    return /^plugin/i.test(path.slice(PROTECTED_TRANSLATION_ROOT.length))
  }
}

function formatCount(value) {
  return String(value).replace(/\B(?=(\d{3})+(?!\d))/g, '.')
}

function badgeColor(percent) {
  if (percent >= 100) return 'brightgreen'
  if (percent >= 90) return 'green'
  if (percent >= 80) return 'yellowgreen'
  if (percent >= 60) return 'yellow'
  if (percent >= 40) return 'orange'
  return 'red'
}

function replacePattern(text, pattern, replacement, label) {
  if (!pattern.test(text)) {
    throw new Error(`README is missing the expected ${label}`)
  }
  return text.replace(pattern, replacement)
}

const manifest = JSON.parse(fs.readFileSync('orca-plugin.json', 'utf8'))
const pack = manifest.contributes?.languagePacks?.[0]
if (!pack) throw new Error('Manifest lists no language pack')

const ref = await resolveOrcaRef()
const [englishRaw, protectedRaw, chromeRaw] = await Promise.all([
  fetchOrcaFile(ref, ENGLISH_PATH),
  fetchOrcaFile(ref, PROTECTED_COPY_PATH),
  fetchOrcaFile(ref, CHROME_PATH)
])

const english = flattenStrings(JSON.parse(englishRaw))
const protectedCopy = JSON.parse(protectedRaw)
const chrome = parseChromeExceptions(chromeRaw)
const isProtectedPath = makePathPolicy(protectedCopy, chrome)

const translatable = new Set(
  [...english.entries()]
    .filter(
      ([path, value]) =>
        value.length > 0 &&
        !isProtectedPath(path) &&
        !SKIP_PATHS.some((pattern) => pattern.test(path))
    )
    .map(([path]) => path)
)

const catalog = JSON.parse(fs.readFileSync(pack.path, 'utf8'))
const translated = [...flattenStrings(catalog).entries()].filter(
  ([path, value]) => value.length > 0 && translatable.has(path)
).length

const total = translatable.size
const percent = total === 0 ? 0 : Math.floor((translated / total) * 100)
const version = ref.replace(/^v/, '')
const badge = `[![Cakupan terjemahan: ${percent}%](https://img.shields.io/badge/terjemahan-${percent}%25-${badgeColor(percent)})](#cakupan)`
const summary = `Terjemahan mengikuti katalog bahasa Inggris Orca ${version} dengan cakupan saat ini\n**${percent}% (${formatCount(translated)}/${formatCount(total)} string)**.`

const before = fs.readFileSync(README, 'utf8')
let after = replacePattern(
  before,
  /^\[!\[Cakupan terjemahan: \d+%\]\(https:\/\/img\.shields\.io\/badge\/terjemahan-\d+%25-[a-z]+\)\]\(#cakupan\)$/m,
  badge,
  'coverage badge'
)
after = replacePattern(
  after,
  /Terjemahan mengikuti katalog bahasa Inggris Orca \S+ dengan cakupan saat ini\n\*\*\d+% \([\d.]+\/[\d.]+ string\)\*\*\./,
  summary,
  'Cakupan summary'
)

console.log(`Orca ${ref}: ${translated}/${total} strings (${percent}%)`)
if (after === before) {
  console.log('README is already up to date.')
} else {
  fs.writeFileSync(README, after)
  console.log('README updated.')
}
