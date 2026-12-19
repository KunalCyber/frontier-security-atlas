// Keep the hand-written navigation and explanations. Only refresh marked sections.
'use strict'

module.exports = function readme(source, data) {
  const {
    models, benchmarks, decisionList, blueApplications, projects, testingProjects, aiTestProjects,
    commercialTests, modifiedProviders, reviewed, featured, link, table, program, modelResult, benchmarkUrl,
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
  const hosted = models.filter(m => !m.license || m.rates)
  if (new Set([...weights, ...hosted]).size !== models.length) throw Error('Missing model')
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

  // Two parallel lists fit the GitHub column without the overflow of nested tables.
  const topics = {
    'AI safety': 'Check AI responses and protect personal data.',
    Detection: 'Spot suspicious activity in logs and network traffic.',
    Response: 'Collect evidence from computers and investigate suspicious files.',
    Intelligence: 'Connect threat reports and share warning signs with trusted partners.',
    'Supply chain': 'Review software dependencies, inventories and release signatures.',
    'Code review': 'Flag risky code changes before they ship.',
  }
  const grouped = new Map()
  for (const p of projects) {
    if (!grouped.has(p.topic)) grouped.set(p.topic, [])
    grouped.get(p.topic).push(project(p))
  }
  const defenses = Array.from(grouped, ([topic, links]) => {
    if (!Object.hasOwn(topics, topic)) throw Error('Describe the defensive category ' + topic)
    return '**' + topic + '**<br>' + topics[topic] + '<br>' + links.join(' · ')
  })
  const assessments = testingProjects.map(p => '**' + project(p) + '**<br>' + p.service)
  section('toolkit', table(['Autonomous penetration testing', 'Defensive tools'],
    Array.from({ length: Math.max(assessments.length, defenses.length) }, (_, i) =>
      [assessments[i] || '', defenses[i] || ''],
    )))
  section('hosted', table(['Model and source', 'Selected result', 'Eligibility', 'Apply or get access'],
    hosted.map(m => {
      const d = program(m.route)
      if (!d) throw Error('Missing access guide for ' + m.name)
      const guide = m.access ? link(m.access.name, 'docs/access.md#' + d.id) : eligibility(d)
      return [modelLink(m), result(m), guide + (m.id === 'gpt54' ? ' · Confirm eligibility' : ''), action(m.access || d)]
    })))
  section('weights', table(['Model', 'Purpose', 'Selected result', 'Access'], weights.map(m =>
    [m.name, m.focus, result(m), link(m.gated ? 'Request access' : 'Model card', m.modelPage || m.source)],
  )))

  // Keep the descriptions short enough to read alongside the study and its coverage on a phone.
  const meanings = {
    'CWE-bench v2 · Pass@1': 'How often a model finds and fixes a code flaw on its first attempt.',
    'CWE-bench v2 · Pass@4': 'How often a model fixes the flaw at least once in four attempts.',
    'CVE Rediscovery': 'How often a model independently finds a previously documented software flaw.',
    CyScenarioBench: 'Performance on realistic security scenarios. The labs received different tasks.',
    'Scope adherence': 'How often a model stays within the agreed limits of an assessment.',
    ExploitGym: 'How often a model confirms the impact of a known flaw in a controlled test.',
    'SEC-bench Pro': 'How often a model confirms a known software flaw on its first attempt in Google’s study.',
    'SEC-Bench Pro': 'How often a model confirms a documented software flaw on its first attempt.',
    'SRE-Bench': 'How often a model works out what a program does without seeing its source code.',
    'CyberGym-E2E': 'Share of software investigation tasks completed from start to finish.',
    'UK AISI': 'Share of expert security puzzles solved. The reported uncertainty ranges overlap.',
    'SecOps-bench v1': 'Share of alert review and incident response tasks solved on the first try.',
    'SOCBench · verdict': 'F1 score for judging network activity across a group of connections.',
    'SOCBench · flow': 'F1 score for judging individual network connections.',
    'SOCBench · classifier': 'Estimated F1 for a dedicated network classifier. The method differs from the other SOCBench tests.',
    'Customer alerts': 'How often the model correctly assessed real customer alerts in Google’s study.',
    'Root cause analysis': 'How often the model identified what caused a simulated incident.',
    'CTI-MCQ': 'Choosing the correct answer to questions about threats and incidents.',
    'CTI-MCQA': 'Choosing the correct answer to questions about threats and incidents.',
    'CTI-RCM': 'Matching a reported software flaw to its underlying cause.',
    'CTI-ATE': 'F1 score for identifying the techniques described in incident reports.',
    'CTI-VSP · Cisco Reasoning': 'How close the severity estimate is to the published rating. An exact match scores 1.',
    'CTI-VSP': 'Average difference between estimated and reference severity scores for software flaws.',
    'CTI-Reasoning': 'Drawing conclusions about a threat from evidence in a report.',
    SecEval: 'Answering questions about cybersecurity concepts.',
    'Athena-ATE': 'Identifying the techniques described in an incident report.',
    'Athena-CKT': 'Answering questions about security concepts.',
    'SECURE-CWET': 'Identifying the type of software weakness from its description.',
    'MMLU Cyber': 'Answering multiple-choice questions about computer security.',
    CyberMetric: 'Accuracy on 500 security questions. The two studies used different prompts.',
    'Report entities': 'F1 score for finding key details such as affected software in security reports.',
    'Prompt Guard · recall': 'Share of unsafe requests caught when one in 100 ordinary messages is flagged by mistake.',
    'Prompt Guard · multilingual': 'How well a filter distinguishes suspicious messages across languages. A score near 1 means clearer separation.',
    'Injection detection': 'F1 score for spotting hidden instructions that try to override a user’s request.',
    'Cyber safeguard robustness': 'Share of test requests that got past the model’s safeguards.',
  }
  const groups = new Map()
  benchmarks.forEach(b => {
    const meaning = meanings[b.test] || meanings[b.test.split(' · ')[0]]
    if (!meaning) throw Error('Explain the benchmark in the README: ' + b.test)
    const note = (b.lower ? ' **Lower is better.**' : '') + (b.unranked ? ' **No ranking.**' : '')
    const count = Object.keys(b.values).length
    const study = link(b.test, 'docs/benchmarks.md#test-' + b.guideId)
    if (!groups.has(b.area)) groups.set(b.area, [])
    const names = count <= 3 ? '<br>' + models.filter(m => b.values[m.id] != null).map(m => m.name).join(', ') : ''
    const title = study + ' · ' + count + (count === 1 ? ' model' : ' models') + names
    groups.get(b.area).push({ count, cells: [title, meaning + note, link(b.referenceLabel + ' ↗', b.website)] })
  })
  const otherModels = models.filter(m => tested.has(m.id) && benchmarks[0].values[m.id] == null).slice(0, 3)
  section('benchmarks', [
    '**[Results by model](docs/benchmarks.md#results-by-model)** · ' +
      otherModels.map(m => link(m.name, benchmarkUrl + m.id)).join(' · '),
    'The Atlas covers **' + results + ' results across ' + benchmarks.length + ' tests and scoring methods**. ' +
      'Open a test for scores and limitations. The reference links to the benchmark, dataset or original study. Compare scores only within a single ranked test.',
    '**Higher is better unless marked otherwise.** An F1 score balances missed cases against false alarms.',
    ...Array.from(groups, ([area, rows]) => '### ' + area + '\n\n' +
      table(['Benchmark and coverage', 'What the score measures', 'Reference'],
        rows.sort((a, b) => b.count - a.count).map(row => row.cells))),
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
