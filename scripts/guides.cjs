// Regenerate GitHub reference pages from the same local data used by the site.
'use strict'
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')
const root = path.resolve(__dirname, '..')
const scripts = ['catalog', 'directory', 'programs'].map(name =>
  fs.readFileSync(path.join(root, 'public', name + '.js'), 'utf8'),
)
const fields = 'catalog, featured, featuredOrder, labs, benchmarks, decisionList, projects, ' +
  'aiTestProjects, commercialTests, testingProjects, modifiedProviders, blueApplications, reviewed'
const {
  catalog, featured, featuredOrder, labs, benchmarks, decisionList, projects,
  aiTestProjects, commercialTests, testingProjects, modifiedProviders, blueApplications, reviewed,
} = vm.runInNewContext(scripts.join('\n') + ';({' + fields + '})')

function text(value) {
  if (value == null) throw Error('Missing guide field')
  return String(value).replaceAll('|', '&#124;').replace(/\s+/g, ' ').trim()
}
function link(label, url) {
  if (!/^(https:\/\/|(?:docs\/)?[a-z]+\.md#)/.test(url) || /[<>\s]/.test(url)) throw Error('Check link ' + url)
  return '[' + text(label) + '](<' + url + '>)'
}
function table(labels, rows) {
  return [labels, labels.map(() => '---'), ...rows].map(row =>
    '| ' + row.map(text).join(' | ') + ' |',
  ).join('\n')
}
const check = process.argv.includes('--check')
function save(file, output) {
  if (/\[object Object\]|\bundefined\b/.test(output)) throw Error('Invalid entry in ' + file)
  const target = path.join(root, file)
  if (check) {
    if (fs.readFileSync(target, 'utf8').replaceAll('\r\n', '\n') !== output)
      throw Error(file + ' is out of date. Run node scripts/guides.cjs')
  } else fs.writeFileSync(target, output)
}
function guide(file, heading, ...blocks) {
  const sections = [
    '[← Frontier Security Atlas](../README.md) · Last updated ' + reviewed,
    '# ' + heading, ...blocks, '[Back to the Atlas](../README.md)',
  ]
  save('docs/' + file + '.md', sections.join('\n\n') + '\n')
}
const models = catalog.slice().sort(featuredOrder)
const names = new Map(models.map(m => [m.id, m.name]))
const rate = n => n == null ? '—' : '$' + n.toLocaleString('en-US', { maximumFractionDigits: 5 })
const score = (b, id) => String(b.values[id]) + b.unit
const program = id => decisionList.find(d => d.id === id)
function modelResult(m, prefix = '') {
  const match = featured.get(m.id)
  if (!match) return ''
  return link(match.label, prefix + 'benchmarks.md#test-' + match.test.guideId) +
    ' · ' + score(match.test, m.id)
}
function accessLinks(m) {
  const d = program(m.route)
  const links = []
  if (d) {
    const target = m.access || d
    links.push(link(target.name, 'access.md#' + d.id.toLowerCase()), link(target.action, target.link))
  }
  if (m.license) links.push(link(m.gated ? 'Request weights' : 'Open weights', m.modelPage || m.source))
  return links.join(' · ') || m.delivery
}

guide('models', 'Model Index',
  'Prices are USD per million uncached text tokens. A dash means the Atlas has no verified figure. Check each model’s source for service tiers and long-context rates.',
  'Google prices use global Google Cloud rates. DeepSeek V4.1 Flash 1214 shows peak rates. Peak hours are 01:00–04:00 and 06:00–10:00 UTC on weekdays outside Chinese public holidays. [Off-peak prices](https://api-docs.deepseek.com/quick_start/pricing/) are $0.15 input and $0.60 output per million tokens. Self-hosting has separate infrastructure and license costs.',
  'Order reflects editorial judgment about usefulness for security work. Compare results only within the [same evaluation](benchmarks.md).',
  table(['Model', 'Lab', 'Input', 'Output', 'Selected result', 'Access'], models.map(m => {
    const token = i => m.delivery === 'Product' ? 'Quote' : rate(m.rates?.[i])
    return [link(m.name, m.source), labs[m.lab], token(0), token(1),
      modelResult(m) || '—', accessLinks(m)]
  })),
)
guide('weights', 'Open-weight models',
  'Review the license, hosting costs and restrictions on commercial use before choosing a model.',
  table(['Model', 'Purpose', 'Terms'], models.filter(m => m.license).map(m =>
    [link(m.name, m.modelPage || m.source), m.focus, m.license],
  )),
)
const benchmarkUrl = 'https://frontiersecurityatlas.pages.dev/#benchmarks/model/'
function modelStudies(m) {
  const primary = featured.get(m.id)?.test
  const studies = benchmarks.filter(b => b.values[m.id] != null)
  studies.sort((a, b) => Number(b === primary) - Number(a === primary))
  if (!studies.length) return 'No verified result for this version'
  return studies.map(b => '[' + b.test + '](#test-' + b.guideId + ') ' + score(b, m.id)).join('<br>')
}
guide('benchmarks', 'Benchmarks',
  'One study may publish several measurements. Check the task, version and scoring method before using a score in a decision.',
  '## Results by model',
  'Open a model for its charts or select a test for the full results and original source. Compare scores only within the same ranked test.',
  table(['Model', 'Verified results'], models.map(m => [link(m.name, benchmarkUrl + m.id), modelStudies(m)])),
  ...benchmarks.map(b => {
    const entries = Object.entries(b.values)
    if (!b.unranked) entries.sort((a, c) => (b.lower ? 1 : -1) * (a[1] - c[1]))
    const order = (b.unranked ? 'Unranked · ' : '') + (b.lower ? 'Lower is better' : 'Higher is better')
    const refs = [link(b.referenceLabel + ' ↗', b.website)]
    if (b.source !== b.website) refs.push(link(b.publisher + ' report ↗', b.source))
    return ['<a name="test-' + b.guideId + '"></a>', '## ' + b.test, b.metric + ' · ' + order,
      table(['Model', 'Score'], entries.map(([id]) => [names.get(id), score(b, id)])),
      b.limit, refs.join(' · ') + ' · [Back to models](#results-by-model)'].join('\n\n')
  }),
)
function describe(d) {
  const actions = [link(d.action, d.link)]
  if (d.source && d.source !== d.link) actions.push(link('Official program details', d.source))
  if (d.id === 'blue') {
    for (const [label, url] of Object.values(blueApplications)) actions.push(link(label, url))
  }
  return ['<a name="' + d.id.toLowerCase() + '"></a>', '### ' + d.name + ' · ' + d.provider,
    d.offer, table(['Decision', 'What to check'], [['Who can apply', d.who],
      ['Approval', d.gate], ['Client work', d.client], ['Cost', d.cost], ['Next step', d.next]]),
    actions.join(' · ')].join('\n\n')
}
guide('access', 'Access programs and partnerships',
  'Model access and permission to perform a security assessment are separate decisions. Confirm written scope and who can receive the findings.',
  '## Model and service access', ...decisionList.filter(d => !d.channel).map(describe),
  '## Partnerships and cloud access', ...decisionList.filter(d => d.channel).map(describe),
)
guide('toolkit', 'Security Toolkit',
  'Use the project links to review the source, maintenance record and terms. Check the data a tool needs before approving it.',
  '## Defensive tools',
  table(['Project', 'Purpose', 'License'], projects.map(p => [link(p.name, p.url), p.brief, p.license])),
  '## AI security testing',
  'These projects evaluate AI applications and models. [Compare commercial services](testing.md) for the same work.',
  table(['Project', 'Focus', 'Operating costs'], aiTestProjects.map(p => [link(p.name, p.url), p.task, p.cost])),
  '## Autonomous assessment',
  'Require written authorization, scope, stop conditions, evidence handling and an independent review of results.',
  table(['Project', 'Review question', 'Terms'], testingProjects.map(p => [link(p.name, p.url), p.review, p.summary])),
)
guide('testing', 'AI security testing',
  'Decide who runs the evaluation, what data leaves your environment and who will verify the findings.',
  '## Open source',
  table(['Tool', 'What it evaluates', 'Operating costs'], aiTestProjects.map(p => [link(p.name, p.url), p.service, p.cost])),
  '## Commercial platforms and services',
  table(['Platform', 'What it evaluates', 'Pricing'], commercialTests.map(p => [
    link(p.name, p.url), p.service + (p.overview ? ' ' + link('Guide', p.overview) : ''),
    p.cost + (p.priceUrl ? ' ' + link('Pricing', p.priceUrl) : ''),
  ])),
)
guide('providers', 'Abliterated models',
  'These providers describe models modified to refuse fewer requests. Changes to safeguards can affect risk, compliance and the controls needed before deployment. Check provider claims and pricing before relying on them.',
  table(['Provider', 'Published offer', 'Price basis', 'Review question'],
    modifiedProviders.map(p => [link(p.name, p.url), p.service, p.price + ' · ' + p.basis, p.review])),
)
const readme = require('./readme.cjs')
const source = fs.readFileSync(path.join(root, 'README.md'), 'utf8').replaceAll('\r\n', '\n')
save('README.md', readme(source, {
  models, benchmarks, decisionList, blueApplications, projects, testingProjects, aiTestProjects,
  commercialTests, modifiedProviders, reviewed, featured, link, table, program, modelResult, benchmarkUrl,
}))
console.log((check ? 'Verified' : 'Generated') + ' the README and seven GitHub guides for ' + reviewed)
