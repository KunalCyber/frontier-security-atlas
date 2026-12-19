'use strict'
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')
const assert = require('node:assert/strict')
const read = (file) => fs.readFileSync(path.join(__dirname, '../public', file), 'utf8')
const {
  catalog,
  decisionList,
  decisionPrograms,
  routes,
  finderFields,
  finderField,
  decisionChecks,
  finderRationale,
  recommendPrograms,
  finderDestination,
  programAction,
  programHash,
  parseProgramHash,
  routeConditions,
  partnerships,
} = vm.runInNewContext(
  [
    read('catalog.js'),
    read('programs.js'),
    `;({
      catalog, decisionList, decisionPrograms, routes, finderFields, finderField, decisionChecks,
      finderRationale, recommendPrograms, finderDestination, programAction, programHash,
      parseProgramHash, routeConditions, partnerships
    })`,
  ].join('\n'),
)
const access = decisionList.filter((d) => !d.channel)
assert.equal(access.length, Object.values(routes).filter((d) => d.link).length)
assert.equal(decisionList.length, access.length + Object.keys(partnerships).length)
for (const [id, record] of Object.entries(partnerships)) {
  assert.equal(decisionPrograms[id].name, record[1])
  assert.equal(decisionPrograms[id].link, record[5])
}
for (const hash of [
  '#access/constructor', '#access/__proto__', '#access/blue/constructor', '#access/cvp/personal',
  '#access/blue/personal/api', '#access/partner/workspace', '#access/blue/unknown', '#access/blue/',
]) assert.equal(parseProgramHash(hash), null, hash)
const entrypoints = {
  personal: 'https://chatgpt.com/cyber',
  government: 'https://openai.com/form/enterprise-trusted-access-for-cyber/',
  workspace: 'https://chatgpt.com/admin/status-and-access',
  api: 'https://platform.openai.com/settings/organization/status-and-access',
}
const roundTrip = (id, answers) => {
  const d = decisionPrograms[id]
  const hash = programHash(d, answers)
  const guide = parseProgramHash('#' + hash)
  assert.equal(guide.id, id, hash)
  assert.equal(programHash(d, guide.answers), hash)
  const [label, url] = programAction(d, answers)
  assert(label && new URL(url).protocol === 'https:')
  assert.deepEqual(Array.from(programAction(d, guide.answers)), [label, url])
  if (id !== 'blue') {
    assert.equal(url, d.link)
    assert.equal(hash, 'access/' + id)
    return
  }
  const { organization, deployment } = answers
  const key =
    organization === 'individual'
      ? 'personal'
      : organization === 'government'
        ? 'government'
        : deployment === 'app'
          ? 'workspace'
          : 'api'
  assert.equal(url, entrypoints[key])
  assert.equal(hash, key === 'api' ? 'access/blue' : 'access/blue/' + key)
  if (key !== 'api') assert.equal(routeConditions(d, guide.answers), routeConditions(d, answers))
}
for (const d of decisionList) {
  roundTrip(d.id, {})
  for (const key of [
    'provider',
    'name',
    'offer',
    'fit',
    'who',
    'next',
    'gate',
    'data',
    'client',
    'cost',
    'alternative',
    'action',
    'source',
    'link',
  ])
    assert(d[key]?.trim(), `${d.id} needs ${key}`)
  for (const url of [
    d.source,
    d.link,
    ...(d.guide?.sources || []).map((a) => a[1]),
    ...(d.other || []).map((a) => a[1]),
  ])
    assert.equal(new URL(url).protocol, 'https:')
  assert(decisionPrograms[d.alt] || d.alt === 'weights')
  assert(d.compare.length >= 1 && d.compare.length <= 2)
  assert.equal(new Set([d.id, ...d.compare]).size, d.compare.length + 1)
  for (const id of d.compare) assert(decisionPrograms[id])
  if (d.rate)
    assert(
      catalog.find((m) => m.route === d.id && m.id === d.rate)?.rates?.length === 2,
      `Missing price for ${d.id}`,
    )
  if (!d.channel) assert(d.guide?.prepare && d.models.length > 0)
}
const combos = Object.keys(finderFields).reduce(
  (rows, key) =>
    rows.flatMap((row) => Object.keys(finderField(key, row)[1]).map((value) => ({ ...row, [key]: value }))),
  [{}],
)
assert.equal(combos.length, 3744)
let conditional = 0
let restricted = 0
let assessmentCount = 0
let individualApiCount = 0
for (const answers of combos) {
  const result = recommendPrograms(answers),
    { ids, title, note, section, action } = result
  const message = JSON.stringify(answers)
  assert(title && note && ids.length <= 3, message)
  assert.equal(new Set(ids).size, ids.length)
  assert.equal(decisionChecks(answers, result).length, answers.goal === 'pentest' ? 4 : 3, message)
  if (section)
    assert(action && ['models', 'platforms', 'partner', 'weights', 'methodology', 'route'].includes(section))
  if (answers.goal === 'assess') {
    assert.equal(section, 'platforms')
    const destinations = { local: 'platforms/open', product: 'platforms/paid', outside: 'platforms/paid' }
    assert.equal(finderDestination(section, answers), destinations[answers.deployment] || 'platforms')
  }
  if (section === 'partner' || section === 'route')
    assert.equal(parseProgramHash('#' + finderDestination(section, answers)).id, section)
  if (result.unmatched && answers.deployment !== 'any') {
    const changed = { ...answers, deployment: 'any' }
    const expected = recommendPrograms(changed).ids
    assert.deepEqual(Array.from(result.alternatives || []), Array.from(expected), message)
    if (expected.length) {
      conditional++
      assert.equal(ids.length, 0, message)
      for (const id of result.alternatives) roundTrip(id, changed)
    }
  } else assert.equal(result.alternatives, undefined, message)
  if (
    answers.organization === 'individual' &&
    ['scan', 'monitor'].includes(answers.goal) &&
    !['local', 'outside'].includes(answers.deployment) &&
    !['service', 'product'].includes(answers.purpose)
  ) {
    restricted++
    assert(result.unmatched && !ids.length && !result.alternatives, message)
    assert.match(note, /no verified option for a personal account/i)
    assert.match(note, /administrator/i)
    assert.doesNotMatch(note, /try a managed product/i)
  }
  if (answers.goal === 'pentest') {
    assessmentCount++
    assert(
      result.assessment &&
        new URL(result.source[1]).hostname ===
          (answers.deployment === 'outside' ? 'www.crest-approved.org' : 'csrc.nist.gov'),
    )
    const { deployment, organization, purpose } = answers
    const client = deployment === 'clientwork' || ['service', 'product'].includes(purpose)
    if (deployment === 'outside' || (organization === 'individual' && (client || deployment !== 'review')))
      assert.equal(ids.length, 0)
    else if (client)
      assert.deepEqual(
        Array.from(ids),
        purpose === 'product' ? ['dayPartners'] : ['claudePartners', 'dayPartners'],
        message,
      )
    else if (deployment === 'review') assert.deepEqual(Array.from(ids), ['blue', 'cvp'])
    else {
      assert(ids.includes('cvp'))
      assert(ids.includes('red'))
    }
    if (answers.deployment === 'outside') assert.match(title, /independent/)
  }
  if (answers.organization === 'individual' && answers.deployment === 'api') {
    assert(!ids.includes('blue'), message)
    if (
      ['defense', 'incident', 'intel'].includes(answers.goal) &&
      !['product', 'service'].includes(answers.purpose)
    ) {
      individualApiCount++
      assert.deepEqual(Array.from(ids), ['cvp'], message)
      const cvp = decisionPrograms.cvp
      assert.match(routeConditions(cvp, answers), /billing.*Defense Access only/, message)
      assert.equal(programAction(cvp, answers)[1], 'https://portal.anthropic.com/programs')
      assert.equal(result.alternatives, undefined, message)
    } else assert(!ids.includes('cvp'), message)
  }
  if (answers.deployment === 'outside') assert.equal(ids.length, 0)
  assert(ids.length || section || result.source, message)
  if (result.source) assert.equal(new URL(result.source[1]).protocol, 'https:')
  for (const id of ids) {
    roundTrip(id, answers)
    const d = decisionPrograms[id]
    assert(d && routeConditions(d, answers) && finderRationale(d, answers) && d.link && d.source, message)
    if (answers.organization === 'individual')
      assert(['blue', 'cvp', 'console', 'mistral', 'fable', 'deepseek'].includes(id), message)
    if (['service', 'product'].includes(answers.purpose))
      assert(d.channel || ['console', 'fable', 'mistral', 'deepseek'].includes(id), message)
    if (answers.deployment === 'local') assert.equal(id, 'tempo')
    if (answers.deployment === 'aws') assert.equal(id, 'bedrock')
    if (answers.deployment === 'google') assert.equal(d.lab, 'google')
    if (answers.deployment === 'app') assert(['blue', 'cvp'].includes(id))
    if (answers.deployment === 'api') assert(!['tempo', 'mdash', 'tempoPartners'].includes(id), message)
    if (id === 'beacon') assert(['special', 'pentest'].includes(answers.goal))
  }
}
assert.equal(assessmentCount, 288)
assert.equal(conditional, 762)
assert.equal(individualApiCount, 12)
assert.equal(restricted, 48)
const check = (organization, goal, deployment, purpose, expected) => {
  const result = recommendPrograms({ organization, goal, deployment, purpose })
  assert.deepEqual(Array.from(result.ids), expected)
}
check('critical', 'defense', 'any', 'internal', ['fairwind', 'blue', 'cvp'])
check('critical', 'special', 'api', 'internal', ['fairwind', 'cvp', 'beacon'])
check('business', 'scan', 'product', 'internal', ['mdash'])
check('business', 'monitor', 'local', 'internal', ['tempo'])
check('individual', 'defense', 'api', 'internal', ['cvp'])
check('individual', 'special', 'api', 'internal', [])
check('individual', 'defense', 'api', 'service', [])
check('individual', 'defense', 'any', 'internal', ['blue', 'cvp'])
check('vendor', 'defense', 'api', 'product', ['dayPartners', 'claudePartners'])
check('business', 'defense', 'local', 'internal', [])
check('business', 'incident', 'app', 'board', ['blue', 'cvp'])
check('government', 'intel', 'aws', 'internal', ['bedrock'])
check('consultancy', 'defense', 'google', 'service', ['googlePartners'])
check('research', 'assess', 'local', 'public', [])
check('startup', 'assurance', 'outside', 'audit', [])
const clientConditions = (purpose) =>
  routeConditions(decisionPrograms.claudePartners, { organization: 'vendor', purpose })
assert.match(clientConditions('product'), /Defense Access only.*retention.*90 days/)
assert.match(clientConditions('service'), /staff-reviewed.*cannot direct Claude/)
assert.match(decisionPrograms.bedrock.gate, /opt-in after approval/)
assert.match(decisionPrograms.tempo.cost, /free.*per site/)
assert.doesNotMatch(decisionPrograms.tempo.cost, /1 GB|30 days/)
assert.match(decisionPrograms.mdash.offer, /Standard scans by default.*select the MAI Cyber preview/)
for (const [id, version] of [
  ['argon4', 'gemini-4-argon'],
  ['flash35', 'gemini-3.5-flash'],
]) {
  const model = decisionPrograms.console.models.find((m) => m.id === id)
  const target = new URL(model.access.link)
  assert.equal(target.hostname, 'console.cloud.google.com')
  assert.equal(target.searchParams.get('model'), version)
}
console.log(`${decisionList.length} guides and ${combos.length} finder combinations passed.`)
