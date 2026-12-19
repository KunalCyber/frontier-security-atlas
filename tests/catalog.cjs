'use strict'
const fs = require('fs'),
  path = require('path'),
  vm = require('vm'),
  assert = require('node:assert/strict')
const root = path.join(__dirname, '../public')
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8')
// Allow just the small pre-paint theme script, with no blanket inline permission.
const { createHash } = require('node:crypto')
function inlineHash(file, tag) {
  const parts = read(file).replaceAll('\r\n', '\n').split('<' + tag + '>')
  assert.equal(parts.length, 2)
  const [source, rest] = parts[1].split('</' + tag + '>')
  assert(rest && source)
  return createHash('sha256').update(source).digest('base64')
}
const headers = read('_headers')
assert(headers.includes(`script-src 'self' 'sha256-${inlineHash('index.html', 'script')}';`))
assert(headers.includes(`style-src 'self' 'sha256-${inlineHash('favicon.svg', 'style')}';`))
assert(!headers.includes('unsafe-'))
for (const rule of [
  "default-src 'none'", "connect-src 'none'", "base-uri 'none'", "frame-ancestors 'none'",
  "form-action 'none'", "style-src-attr 'none'", "script-src-attr 'none'",
  'Strict-Transport-Security: max-age=31536000', 'Referrer-Policy: no-referrer',
  'Cross-Origin-Opener-Policy: same-origin', 'Cross-Origin-Resource-Policy: same-origin',
  'X-Content-Type-Options: nosniff', '! Access-Control-Allow-Origin',
]) assert(headers.includes(rule), rule)

const { catalog, labs, routes, benchmarks, projects, priorities, recommendation, featured } =
  vm.runInNewContext(
    read('catalog.js') + '\n;({catalog,labs,routes,benchmarks,projects,priorities,recommendation,featured})',
  )
assert.equal(recommendation.size, catalog.length)
const ordered = priorities.flatMap((group) => group.ids)
assert.equal(ordered.length, catalog.length)
assert.equal(new Set(ordered).size, catalog.length)
assert(priorities[0].ids.every((id) => featured.has(id)))
const ids = new Set(catalog.map((m) => m.id))
assert.equal(ids.size, catalog.length)
function url(s) {
  const u = new URL(s)
  assert.equal(u.protocol, 'https:', s)
  assert(!u.username && !u.password && !/["<>\s]/.test(s), s)
}
for (const m of catalog) {
  assert(labs[m.lab] && routes[m.route] && m.requirement)
  assert(!routes[m.route].lab || routes[m.route].lab === m.lab)
  for (const pair of [m.rates, m.long])
    if (pair) assert(pair.length === 2 && pair.every((n) => Number.isFinite(n) && n > 0))
  url(m.source)
  if (m.modelPage) url(m.modelPage)
  if (m.access) {
    url(m.access.link)
    assert(m.access.name && m.access.action)
  }
}
for (const b of benchmarks) {
  assert(Object.keys(b.values).length > 0, b.test)
  assert(Object.keys(b.values).every((id) => ids.has(id)))
  url(b.source)
  url(b.website)
  assert(Number.isInteger(b.guideId) && b.referenceLabel)
  assert(b.metric && b.limit && b.max > 0, b.test)
  assert(Object.values(b.values).every((n) => Number.isFinite(n) && n >= 0 && n <= b.max), b.test)
}
for (const r of Object.values(routes)) {
  if (r.link) url(r.link)
  if (r.partnerUrl) url(r.partnerUrl)
}
const { testingProjects, modifiedProviders, aiTestProjects, commercialTests } = vm.runInNewContext(
  read('directory.js') + '\n;({testingProjects,modifiedProviders,aiTestProjects,commercialTests})',
)
for (const p of [...testingProjects, ...modifiedProviders]) {
  assert(p.name && p.review && p.summary && p.sources.length)
  for (const [n, src] of p.sources) {
    assert(n)
    url(src)
  }
}
const repoIds = new Set([...projects, ...testingProjects, ...aiTestProjects].map((p) => p.url))
assert.equal(repoIds.size, projects.length + testingProjects.length + aiTestProjects.length)
for (const p of [...aiTestProjects, ...commercialTests]) {
  url(p.url)
  assert(p.area && p.service && p.task && p.cost)
  if (p.repo) assert(p.license && p.pushed && p.stars && p.url === 'https://github.com/' + p.repo)
  if (p.priceUrl) url(p.priceUrl)
  if (p.overview) url(p.overview)
}
for (const p of modifiedProviders) {
  url(p.url)
  url(p.priceUrl)
  assert(p.price && p.plans.length && p.service && p.service.length < 148)
}
for (const p of [...projects, ...testingProjects]) url(p.url)

// The GitHub front page must carry the destinations itself, even when a guide also links to them.
const readme = read('../README.md')
const rowFor = (section, name) => {
  const rows = readme.split('<!-- atlas:' + section + ' -->')[1]?.split('<!-- /atlas:')[0].split('\n')
  const row = rows?.find(line => line.startsWith('| [' + name + '](') || line.startsWith('| ' + name + ' |'))
  assert(row, 'Missing README entry for ' + name)
  return row
}
for (const [section, entries] of Object.entries({
  tools: aiTestProjects,
  services: commercialTests, providers: modifiedProviders,
})) {
  for (const p of entries) assert(rowFor(section, p.name).includes('](<' + p.url + '>)'), p.name)
}
for (const m of catalog) {
  const route = m.access || routes[m.route]
  if (route.link) assert(rowFor('hosted', m.name).includes('](<' + route.link + '>)'), m.name)
  if (m.license) assert(rowFor('weights', m.name).includes('](<' + (m.modelPage || m.source) + '>)'), m.name)
  assert(!m.legacy && m.route !== 'archive')
}
assert(!readme.includes('docs/assets/program-finder.png'))
assert(readme.includes('https://frontiersecurityatlas.pages.dev/#finder'))
const toolkit = readme.split('<!-- atlas:toolkit -->')[1].split('<!-- /atlas:toolkit -->')[0]
const projectsByColumn = toolkit.trim().split('\n').slice(2).map(row => row.split('|'))
for (const [column, entries] of [[1, testingProjects], [2, projects]]) {
  for (const p of entries) {
    const match = '[' + p.name + '](<' + p.url + '>)'
    assert.equal(projectsByColumn.filter(row => row[column].includes(match)).length, 1, p.name)
  }
}
const sections = Array.from(readme.matchAll(/^## (.+)$/gm), match => match[1].trim())
assert.deepEqual(sections.slice(0, 4), ['Directory', 'Model Index', 'Access programs', 'Security toolkit'])
const accessSection = readme.split('## Access programs')[1].split('## Security toolkit')[0]
assert.match(accessSection, /### Program Finder[\s\S]+### Applications[\s\S]+### Partnerships and cloud access/)
const benchmarkGuide = read('../docs/benchmarks.md').split('## Results by model')[1].split('<a name=')[0]
assert(readme.includes('[Results by model](docs/benchmarks.md#results-by-model)'))
for (const m of catalog) {
  const href = 'https://frontiersecurityatlas.pages.dev/#benchmarks/model/' + m.id
  const row = benchmarkGuide.split('\n').find(line => line.includes('](<' + href + '>)'))
  assert(row && row.includes(m.name), m.name)
  const studies = benchmarks.filter(b => b.values[m.id] != null)
  assert.equal(row.split('](#test-').length - 1, studies.length, m.name)
  for (const b of studies)
    assert(row.includes('[' + b.test + '](#test-' + b.guideId + ') ' + b.values[m.id] + b.unit), m.name)
}
const cisco = benchmarks.find(b => b.test === 'CTI-VSP · Cisco Reasoning')
assert(!cisco.lower && cisco.max === 1 && cisco.metric.includes('similarity'))
assert(benchmarks.find(b => b.test === 'CTI-VSP · BeyondCTI').lower)
assert(benchmarks.filter(b => b.test.includes('BeyondCTI')).every(b => b.unranked))
assert.equal(new Set(benchmarks.map(b => b.guideId)).size, benchmarks.length)
for (const b of benchmarks) {
  const row = rowFor('benchmarks', b.test)
  const count = Object.keys(b.values).length
  assert(row.includes('](<' + b.website + '>)'), b.test)
  assert(row.includes('](<docs/benchmarks.md#test-' + b.guideId + '>) · ' + count + ' model'), b.test)
  assert.equal(row.includes('Lower is better'), !!b.lower, b.test)
  assert.equal(row.includes('No ranking'), !!b.unranked, b.test)
}
console.log(
  catalog.length, 'models,', benchmarks.length, 'evaluations,', repoIds.size, 'projects,',
  aiTestProjects.length + commercialTests.length, 'AI testing entries and',
  modifiedProviders.length, 'provider pricing records validated.',
)
