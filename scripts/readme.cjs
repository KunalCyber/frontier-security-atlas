// Keep the hand-written navigation and explanations. Only refresh marked sections.
'use strict'

module.exports = function readme(source, data) {
  const {
    models, benchmarks, decisionList, blueApplications, projects, testingProjects, aiTestProjects,
    commercialTests, modifiedProviders, reviewed, featured, link, table, program, modelResult,
  } = data
  const tools = testingProjects.length + projects.length + aiTestProjects.length
  const tested = new Set(benchmarks.flatMap(b => Object.keys(b.values)))
  const results = benchmarks.reduce((n, b) => n + Object.keys(b.values).length, 0)
  const date = new Date(reviewed).toLocaleDateString('en-GB', {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
  })
  const section = (key, content) => {
    const start = '<!-- atlas:' + key + ' -->'
    const end = '<!-- /atlas:' + key + ' -->'
    const [before, afterStart, duplicate] = source.split(start)
    const [old, after, extra] = (afterStart || '').split(end)
    if (duplicate != null || extra != null || !old || after == null) throw Error('Check README section ' + key)
    source = before + start + '\n\n' + content + '\n\n' + end + after
  }
  const modelLink = m => link(m.name, m.source)
  const result = m => modelResult(m, 'docs/') || 'No result listed'
  const eligibility = d => link(d.name, 'docs/access.md#' + d.id.toLowerCase())
  const action = d => link(d.action, d.link)
  const project = p => link(p.name, p.url) + (p.archived ? ' · Archived' : '')
  const weights = models.filter(m => m.license)
  const hosted = models.filter(m => !m.legacy && (!m.license || m.rates))
  const historical = models.filter(m => m.legacy)
  if (new Set([...weights, ...hosted, ...historical]).size !== models.length) throw Error('Missing model')
  for (const m of models) {
    if (tested.has(m.id) !== featured.has(m.id)) throw Error('Check selected result for ' + m.name)
  }
  section('summary', [
    'Frontier Security Atlas is a free directory of **' + models.length + ' AI models for cybersecurity** and **' +
      tools + ' security projects**. Compare published results for [**' + tested.size +
      ' evaluated models**](#benchmarks), [check prices](docs/models.md) and [find out where to apply](#access-programs). ' +
      'Explore open-source tools for [defense](#defensive-tools), [autonomous testing](#autonomous-penetration-testing) and [testing AI itself](#ai-security-testing).',
    '**[Open the Atlas ↗](https://frontiersecurityatlas.pages.dev/)** · [Find an access program](https://frontiersecurityatlas.pages.dev/#finder) · [Download offline](#use-it-offline) · [Methodology](#methodology)',
    '![' + models.length + ' models, ' + benchmarks.length + ' benchmark views, ' + decisionList.length +
      ' program guides and ' + tools + ' security tools](docs/assets/index.png)',
  ].join('\n\n'))

  section('autonomous', table(['Project on GitHub', 'What it does'], testingProjects.map(p => [project(p), p.service])))
  section('hosted', table(['Model and source', 'Selected result', 'Eligibility', 'Apply or get access'],
    hosted.map(m => {
      const d = program(m.route)
      if (!d) throw Error('Missing access guide for ' + m.name)
      return [modelLink(m), result(m), eligibility(d), action(d)]
    })))
  section('weights', table(['Model', 'Purpose', 'Selected result', 'Access'], weights.map(m =>
    [m.name, m.focus, result(m), link(m.gated ? 'Request access' : 'Model card', m.modelPage || m.source)],
  )))
  section('archive', table(['Model and source', 'Selected result'], historical.map(m => [modelLink(m), result(m)])))

  const areas = {
    'Code security': 'Can the model spot and fix security flaws in software?',
    'Detection': 'Can it tell which alerts need attention and explain what happened?',
    'Threat intelligence': 'Can it interpret security reports and identify the threats they describe?',
    'AI safeguards': 'Can it recognize unsafe requests and attempts to override instructions?',
  }
  const groups = new Map()
  benchmarks.forEach((b, i) => {
    if (!areas[b.area]) throw Error('Explain the new benchmark area ' + b.area)
    if (!groups.has(b.area)) groups.set(b.area, [])
    groups.get(b.area).push(link(b.test, 'docs/benchmarks.md#test-' + i))
  })
  section('benchmarks', [
    'Each orange square in the banner represents one of the **' + results + ' recorded results**. ' +
      'Each column is a model and each row is a test or scoring method. A gap means the Atlas has no result for that pairing.',
    ...Array.from(groups, ([area, links]) => '**' + area + '** &nbsp; ' + areas[area] + '\n\n' + links.join(' · ')),
  ].join('\n\n'))

  const programs = list => table(['Eligibility guide', 'What the program offers', 'Official link'], list.map(d => [
    d.provider + ' · ' + eligibility(d), d.offer, action(d),
  ]))
  section('programs', [
    programs(decisionList.filter(d => !d.channel)),
    '**Other Daybreak Blue applications** &nbsp; ' +
      Object.values(blueApplications).map(([label, url]) => link(label, url)).join(' · '),
  ].join('\n\n'))
  section('partners', programs(decisionList.filter(d => d.channel)))
  section('defense', table(['Project on GitHub', 'Area', 'What it does'],
    projects.map(p => [project(p), p.topic, p.brief])))
  section('tools', table(['Project on GitHub', 'What it checks'], aiTestProjects.map(p => [project(p), p.service])))
  section('services', table(['Platform or service', 'What it checks'], commercialTests.map(p => [
    project(p) + (p.priceUrl ? ' · ' + link('Pricing', p.priceUrl) : ''), p.service,
  ])))
  section('providers', table(['Provider', 'What it offers', 'Published pricing'], modifiedProviders.map(p =>
    [project(p), p.service, p.price + ' · ' + p.basis],
  )))
  section('review', '**Last updated ' + date + '.** Model order reflects task fit, evidence, access and cost. ' +
    'The Atlas includes provider reports and third-party studies. Each [benchmark table](docs/benchmarks.md) links to its source and explains the limits of the comparison.')
  return source
}
