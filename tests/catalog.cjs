'use strict'
const fs = require('fs'),
  path = require('path'),
  vm = require('vm'),
  assert = require('node:assert/strict')
const root = path.join(__dirname, '../public')
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8')
// Allow just the small pre-paint theme script, with no blanket inline permission.
const { createHash } = require('node:crypto')
const bootstrap = [...read('index.html').replaceAll('\r\n', '\n').matchAll(/<script>([\s\S]*?)<\/script>/g)]
assert.equal(bootstrap.length, 1)
const hash = createHash('sha256').update(bootstrap[0][1]).digest('base64')
assert(read('_headers').includes(`script-src 'self' 'sha256-${hash}';`), 'Check theme script hash ' + hash)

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
}
for (const b of benchmarks) {
  assert(Object.keys(b.values).every((id) => ids.has(id)))
  url(b.source)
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
}
for (const p of modifiedProviders) {
  url(p.priceUrl)
  assert(p.price && p.plans.length && p.service && p.service.length < 148)
}
for (const p of [...projects, ...testingProjects]) url(p.url)
console.log(
  catalog.length, 'models,', benchmarks.length, 'evaluations,', repoIds.size, 'projects,',
  aiTestProjects.length + commercialTests.length, 'AI testing entries and',
  modifiedProviders.length, 'provider pricing records validated.',
)
