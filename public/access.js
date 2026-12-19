'use strict'
let programLab = ''
let programCompare = []
let finderAnswers = {}
const programTabs = [
  ['route', 'Model access'],
  ['partner', 'Partnerships & channels'],
]
const progBtn = (attribute, label, style = 'plain') =>
  `<button type="button" class="${style}" data-prog-${attribute}>${label}</button>`
const programTools = () =>
  `<div class="programTools">${progBtn('compare', icon('git-compare-arrows', 17) + 'Compare programs', 'secondary')}${progBtn('find', compassMark() + 'Program Finder', 'primary')}</div>`
const goBtn = (id, label) => progBtn(`go="${id}"`, label + icon('arrow-right', 14), 'plain progLink')
const guideLink = (id) => goBtn(id, 'View ' + (decisionPrograms[id]?.name || 'open weights'))
const programCompareBtn = (ids, label = 'Compare') =>
  progBtn(`compare="${ids.join(',')}"`, icon('git-compare-arrows', 16) + label, 'secondary')
const programIdentity = (d, permalink) =>
  `<div>${logo(d)}<div><div class="issuer">${d.provider} <span>·</span> ${d.type}</div><h2>${permalink ? `<a class="programPermalink" href="#${permalink}" title="Link to this guide">${d.name}</a>` : d.name}</h2></div></div>`
const programRate = (d) => (d.rate ? byId(d.rate) : null)
const priceSource = (d) => (d.rate === 'titanium' ? programRate(d).modelPage : programRate(d)?.source)
const usageRate = (d) => {
  const m = programRate(d)
  return m ? `${m.name} · ${usd(m.rates[0])} input / ${usd(m.rates[1])} output per 1M tokens` : ''
}
function priceNote(d) {
  const m = programRate(d)
  return `${['fairwind', 'beacon', 'blue', 'red', 'cvp'].includes(d.id) ? 'Program fee undisclosed. ' : ''}${d.cost}${m?.long ? ` Above 272K input tokens, ${usd(m.long[0])} input / ${usd(m.long[1])} output per 1M.` : ''}`
}
function programPrice(d) {
  if (!d.rate) return `<span>${esc(d.cost)}</span>`
  const m = programRate(d)
  return `<span class="programRate">${link(priceSource(d), m.name)} <span>${usd(m.rates[0])} input / ${usd(m.rates[1])} output</span> per 1M tokens</span>`
}
const programRefs = (d) =>
  [
    ['Provider details', d.source],
    ...(d.guide?.sources || []),
    ...(d.rate ? [['Model pricing', priceSource(d)]] : []),
    ...(d.partner ? [[d.partner, d.partnerUrl]] : []),
  ].filter(([, link], i, refs) => refs.findIndex(([, url]) => url === link) === i)
const programTiming = (d) =>
  d.type === 'General API' || d.type === 'API or open weights'
    ? 'Account setup and model availability vary.'
    : 'No guaranteed decision time verified.'
function programCard(d, answers = {}) {
  const timing = programTiming(d)
  const [action, url] = programAction(d, answers)
  const others = d.other ? [[d.action, d.link], ...d.other].filter(([, target]) => target !== url) : []
  return `<article tabindex="-1" class="record programCard" data-route="${d.id}" aria-label="${esc(d.name)}">
 <div class="recordHead">${programIdentity(d, programHash(d, answers))}<div class="programActions">${programCompareBtn([d.id, ...d.compare])}${link(url, action, 'primary')}</div></div>
 <p class="programOffer">${esc(d.offer)}</p>
 <div class="guideGrid"><div><h3>Who can apply</h3><p>${esc(d.who)}</p></div><div><h3>How to start</h3><p>${esc(d.next)}</p></div>
 <div><h3>${d.channel ? 'What to confirm' : 'Approval conditions'}</h3><p>${esc(routeConditions(d, answers))}</p></div>
 <div><h3>${d.rate ? 'Sample model rate · USD' : 'Cost'}</h3><p>${programPrice(d)}</p></div></div>
 ${others.length ? extList(others) : ''}
 <div class="programVerdict"><div><strong>Atlas assessment</strong> ${esc(d.fit)}</div><div>${esc(d.alternative)} ${guideLink(d.alt)}</div></div>
 <details><summary>Requirements, restrictions and sources</summary>
 <div class="guideText">${d.guide ? `<p><strong>What to prepare</strong>${esc(d.guide.prepare)}</p>` : ''}
 <p><strong>Data and access controls</strong>${esc(d.data)}</p>
 <p><strong>Customer work</strong>${esc(d.client)}</p>
 <p><strong>Cost and timing</strong>${esc(priceNote(d))} ${timing}</p></div>
 ${d.guide ? `<div class="guideText">${d.guide.details.map(([k, v]) => `<p><strong>${esc(k)}</strong>${esc(v)}</p>`).join('')}</div>` : ''}${extList(programRefs(d))}
 </details>
 ${d.models.length ? modelPills(d.models) : ''}</article>`
}
function access() {
  const pool = decisionList.filter((d) => !!d.channel === partnerTab)
  const providers = Object.fromEntries(pool.map((d) => [d.lab, d.provider]))
  const bar = `<div class="tabs programTabs">${tabs('access', programTabs, partnerTab ? 'partner' : 'route')}<select aria-label="Filter by provider" id="programLab">${options({ '': 'All providers', ...providers }, programLab)}</select></div>`
  const list = pool.filter(
    (d) =>
      (!programLab || programLab === d.lab) &&
      includes(
        d.name,
        d.id,
        d.type,
        d.provider,
        d.lab,
        d.kind,
        d.offer,
        d.fit,
        d.who,
        d.next,
        d.client,
        d.gate,
        d.data,
        d.cost,
        d.partner,
        d.audience,
        d.note,
        d.external,
        d.guide?.who,
        d.guide?.prepare,
        d.guide?.details.flat().join(' '),
        d.other?.flat().join(' '),
        ...d.models.map((m) => m.name),
      ),
  )
  const guide = decisionPrograms[activeGuide()]
  if (guide) {
    const back = progBtn(
      'browse="' + (partnerTab ? 'partner' : 'route') + '"',
      icon('arrow-left', 14) + (partnerTab ? 'All partnerships and channels' : 'All access programs'),
      'plain progLink',
    )
    return bar + '<div class="programNote guideBack">' + back + '</div>' + programCard(guide, guideAnswers())
  }
  const search = norm(find.value)
  if (search) {
    const exact = (d) => Number(norm(d.name).includes(search))
    list.sort((a, b) => exact(b) - exact(a))
  }
  const note = partnerTab
    ? 'Confirm customer rights separately. Cloud account approval and provider approval may both be required.'
    : 'Prices show one model’s usage cost. Program approval and fees are separate.'
  return (
    bar +
    `<div class="programNote"><span>${list.length} ${list.length === 1 ? 'route' : 'routes'}</span> ${note}</div>` +
    (list.map((d) => programCard(d)).join('') ||
      blank('No matching programs in this view') +
        `<div class="programSwitch">${progBtn(`browse="${partnerTab ? 'route' : 'partner'}"`, 'Browse ' + programTabs[partnerTab ? 0 : 1][1])}</div>`)
  )
}
function clearGuideHash(onPartner = partnerTab) {
  if (!activeGuide()) return
  const url = onPartner ? '#access/partner' : '#access'
  if (location.hash !== url) history.replaceState(null, '', url)
  document.title = 'Access programs · Frontier Security Atlas'
}
const activeGuide = () => parseProgramHash(location.hash)?.id || ''
const guideAnswers = () => parseProgramHash(location.hash)?.answers || {}
function goProgram(id, answers = guideAnswers()) {
  const item = decisionPrograms[id]
  if (panel.open) panel.close()
  closeDetails(false)
  const hash = '#' + (item ? programHash(item, answers) : finderDestination(id, answers))
  if (location.hash !== hash) {
    location.hash = hash
    return
  }
  if (!item && !['partner', 'route'].includes(id)) {
    enter()
    main.focus({ preventScroll: true })
    return
  }
  programLab = ''
  find.value = ''
  partnerTab = item ? !!item.channel : id === 'partner'
  draw()
  const target = item ? $(`[data-route="${id}"]`) : $(`[data-access="${id}"]`)
  previous = target
  target?.focus({ preventScroll: true })
  if (item) document.title = item.name + ' · Frontier Security Atlas'
  window.scrollTo(0, 0)
  if (item && target?.getBoundingClientRect().top > innerHeight * 0.43)
    $('.guideBack')?.scrollIntoView({ block: 'start' })
}
const compassMark = (w = 18) =>
  `<svg width="${w}" height="${w}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><circle cx="12" cy="12" r="9.7"/><path d="M16.7 7.3L13.8 13.8 7.3 16.7 10.2 10.2Z"/><path d="M16.7 7.3L13.8 13.8 10.2 10.2Z" fill="currentColor"/></svg>`
const stepLabels = ['Applicant', 'Goal', 'Delivery', 'Audience']
let finderStep = 0,
  finderEditing = false,
  finderComplete = false
function launchFinder() {
  if (document.body.classList.contains('menuOpen')) {
    menu(false)
    $('#menu').focus({ preventScroll: true })
  }
  if (finderComplete) finderResults()
  else showFinder(finderStep)
}
function showFinder(step = 0) {
  finderStep = step
  const key = finderChoices[step]
  const [question, choices] = finderField(key, finderAnswers)
  const selected = finderAnswers[key]
  const ready = finderChoices.every((k) => finderAnswers[k])
  const steps = finderChoices
    .map((name, i) => {
      const done = finderAnswers[name] && finderChoices.slice(0, i).every((k) => finderAnswers[k])
      return `<button type="button" data-prog-step="${i}" ${i === step ? 'aria-current="step"' : ''} ${done || i === step ? '' : 'disabled'}><span>${done && i !== step ? icon('check', 13) : i + 1}</span>${stepLabels[i]}</button>`
    })
    .join('')
  const entries = Object.entries(choices)
    .map(
      ([id, title]) =>
        `<label class="choiceRow"><input type="radio" name="${key}" value="${id}" required ${selected === id ? 'checked' : ''}><span>${esc(title)}</span></label>`,
    )
    .join('')
  dialog(
    'Program Finder',
    `<form id="programQuestions">
 <nav class="stepNav" aria-label="Finder progress">${steps}</nav>
 <h3 id="stepQuestion" tabindex="-1">${question}</h3><p id="stepHint">${key === 'deployment' && finderAnswers.goal === 'pentest' ? 'Choose the arrangement that best describes your engagement.' : questionHints[key]}</p>
 <div class="choiceGrid" role="radiogroup" aria-labelledby="stepQuestion" aria-describedby="stepHint">${entries}</div>
 <div class="questionFoot">${step ? progBtn(`step="${step - 1}"`, icon('arrow-left', 15) + 'Back', 'plain progLink') : ''}
 <span>Answers stay in this tab.</span><button type="submit" class="primary" ${selected ? '' : 'disabled'}>${step === 3 || (finderEditing && ready) ? 'See recommendation' : 'Continue'}${icon('arrow-right', 16)}</button></div></form>`,
    'finderDialog finderFlow',
  )
  $('#stepQuestion').focus({ preventScroll: true })
}
function editFinder(step) {
  finderEditing = true
  finderComplete = false
  showFinder(step)
}
function resetFinder() {
  finderAnswers = {}
  finderEditing = false
  finderComplete = false
  showFinder(0)
}
function finderResults() {
  const result = recommendPrograms(finderAnswers)
  const { ids, note, section: dest, action } = result
  const summary = finderChoices
    .map(
      (k, i) =>
        `<button data-prog-answer="${i}" aria-label="Change ${stepLabels[i].toLowerCase()}, ${esc(finderField(k, finderAnswers)[1][finderAnswers[k]])}"><span>${stepLabels[i]}</span>${esc(finderField(k, finderAnswers)[1][finderAnswers[k]])}</button>`,
    )
    .join('')
  const checklist = decisionChecks(finderAnswers, result)
  const alternatives = (result.alternatives || []).map((id) => {
    const d = decisionPrograms[id]
    const hash = programHash(d, { ...finderAnswers, deployment: 'any' })
    return `<a class="progLink" href="#${hash}">${esc(d.name)}${icon('arrow-right', 14)}</a>`
  })
  finderComplete = true
  finderEditing = false
  dialog(
    'Program Finder',
    `<div class="finderSelection">${summary}</div>
 <div class="finderIntro"><div class="recommendBy">Atlas assessment${ids.length ? '<span>' + ids.length + ' ' + (ids.length === 1 ? 'program' : 'programs') + ' to review</span>' : ''}</div><h3 tabindex="-1" id="finderOutcome">${esc(result.title)}</h3><p>${esc(note)}</p>
 ${alternatives.length ? `<p>If the delivery method can change, review ${alternatives.join(', ')}.</p>` : ''}</div>
 <div class="finderActions">
 ${ids.length > 1 ? programCompareBtn(ids, 'Compare matches') : dest ? progBtn(`go="${dest}"`, action + icon('arrow-right', 16), 'primary') : !ids.length && result.source ? link(result.source[1], result.source[0]) : ''}
 ${progBtn('brief', icon('download', 16) + 'Download PDF', !ids.length && !dest ? 'primary' : 'secondary')}</div>
 ${ids
   .map((id) => {
     const d = decisionPrograms[id],
       [label, url] = programAction(d, finderAnswers)
     return `<article class="programResult" data-result="${id}"><div class="recordHead">${programIdentity(d)}</div><p>${esc(finderRationale(d, finderAnswers))}</p>
  <p class="resultGate"><strong>Check first</strong> ${esc(routeConditions(d, finderAnswers))}</p>
  <div>${goBtn(id, 'View ' + d.name + ' guide')}${link(url, label)}</div></article>`
   })
   .join('')}
 <details class="finderChecks" ${ids.length ? '' : 'open'}><summary>What to confirm before you proceed</summary>
 <ul>${checklist.map((line) => `<li>${esc(line)}</li>`).join('')}</ul>${result.source && (ids.length || dest) ? link(result.source[1], result.source[0]) : ''}</details>
 <div class="finderExit">${progBtn('edit', icon('arrow-left', 15) + 'Edit answers', 'plain progLink')}${progBtn('reset', icon('refresh-ccw', 14) + 'Start over', 'plain progLink')}</div>
 <p class="finderFine">The PDF includes your choices, recommendation and sources. It is generated on this device.</p>`,
    'finderDialog finderFlow',
  )
  $('#finderOutcome').focus({ preventScroll: true })
}
function exportFinderBrief() {
  AtlasBrief.finder({ ...finderAnswers })
}
const programRows = [
  ['What you get', (d) => d.offer],
  ['Atlas assessment', (d) => d.fit],
  ['Who can apply', (d) => d.who],
  ['Conditions', routeConditions],
  ['Cost', (d) => [usageRate(d), priceNote(d)].filter(Boolean).join('. ')],
  ['Customer work', (d) => d.client],
  ['Data and access', (d) => d.data],
  ['What to prepare', (d) => d.guide?.prepare || d.prepare],
  ['Decision time', programTiming],
  ['Consider instead', (d) => d.alternative],
  ['How to start', (d) => d.next],
]
let comparisonFromFinder = false
const comparisonAnswers = () => comparisonFromFinder ? finderAnswers : guideAnswers()
function comparisonSlots() {
  return [...programCompare, ...(programCompare.length < 3 ? [''] : [])]
    .map((id, index) => {
      const groups = programTabs
        .map(
          ([key, label]) =>
            `<optgroup label="${label}">${options(Object.fromEntries(decisionList.filter((d) => !!d.channel === (key === 'partner') && (d.id === id || !programCompare.includes(d.id))).map((d) => [d.id, d.name])), id)}</optgroup>`,
        )
        .join('')
      return `<label>${id ? logo(decisionPrograms[id]) : icon('plus', 16)}<select data-program-slot="${index}" aria-label="Program ${index + 1}">${index === 2 ? `<option value="">${id ? 'Remove program' : 'Add a third program'}</option>` : ''}${groups}</select></label>`
    })
    .join('')
}
function comparePrograms(focus) {
  const list = programCompare.map((id) => decisionPrograms[id])
  const row = (label, render, cls = '') =>
    `<div class="programRow ${cls}" role="row"><strong role="rowheader">${label}</strong>${list.map((d) => `<div role="cell"><span class="compactProgram">${d.name}</span>${render(d)}</div>`).join('')}</div>`
  const answers = comparisonAnswers()
  dialog(
    'Compare programs',
    `<div class="programCompareTools">${comparisonFromFinder ? progBtn('results', icon('arrow-left', 15) + 'Back to matches', 'plain progLink') : '<span>Choose two or three routes.</span>'}${progBtn('export', icon('download', 16) + 'Download PDF', 'secondary')}</div>
 <div class="programSlots">${comparisonSlots()}</div>
 <div role="table" aria-label="Access program comparison" class="programMatrix cols${list.length}">
 <div role="row" class="programRow programNames"><span role="columnheader">Program</span>${list.map((d) => `<div role="columnheader">${d.name}<small>${d.provider}</small></div>`).join('')}</div>
 ${programRows.map(([label, fn]) => row(label, (d) => esc(fn(d, answers)), label === 'Atlas assessment' ? 'assessmentRow' : '')).join('')}
 ${row('Next step', (d) => {
   const [label, url] = programAction(d, answers)
   return `${link(url, label)}<br>${goBtn(d.id, 'Full guide')}`
 })}
 ${row(
   'Sources',
   (d) =>
     programRefs(d)
       .map(([label, url]) => link(url, label))
       .join(' '),
   'referenceRow',
 )}</div>
 <p class="programDisclaimer">Last updated ${date}. USD usage rates cover the named model only. Confirm program fees, billing, availability and permissions with the provider.</p>`,
    'programCompare',
  )
  if (focus != null) $(`[data-program-slot="${focus}"]`).focus({ preventScroll: true })
}
function exportProgramBrief() {
  AtlasBrief.programs(
    programCompare.map((id) => decisionPrograms[id]),
    comparisonAnswers(),
  )
}
document.addEventListener('submit', (event) => {
  if (event.target.id !== 'programQuestions') return
  event.preventDefault()
  const missing = finderChoices.findIndex((k) => !finderAnswers[k])
  if (missing < 0 && (finderStep === 3 || finderEditing)) finderResults()
  else showFinder(finderEditing || finderStep === 3 ? missing : finderStep + 1)
})
document.addEventListener('change', (event) => {
  const el = event.target
  if (el.form?.id === 'programQuestions' && el.type === 'radio') {
    if (el.name === 'goal' && (finderAnswers.goal === 'pentest') !== (el.value === 'pentest')) {
      delete finderAnswers.deployment
    }
    finderAnswers[el.name] = el.value
    if (el.name === 'goal') {
      $('[data-prog-step="2"]').disabled = !finderAnswers.deployment
      $('[data-prog-step="3"]').disabled = !finderAnswers.deployment || !finderAnswers.purpose
      if (!finderAnswers.deployment) {
        $('[data-prog-step="2"] span').textContent = '3'
        $('[data-prog-step="3"] span').textContent = '4'
      }
    }
    if (finderEditing && el.name === 'goal')
      $('#programQuestions [type=submit]').innerHTML =
        (finderAnswers.deployment ? 'See recommendation' : 'Continue') + icon('arrow-right', 16)
    $('#programQuestions [type=submit]').disabled = false
    return
  }
  if (el.id === 'programLab') {
    clearGuideHash()
    programLab = el.value
    redrawFocus('#programLab')
  }
  if ('programSlot' in el.dataset) {
    const slot = Number(el.dataset.programSlot)
    programCompare[slot] = el.value
    programCompare = programCompare.filter(Boolean)
    comparePrograms(slot)
  }
})
function handlePrograms(d) {
  if ('progFind' in d) launchFinder()
  else if ('progStep' in d) showFinder(Number(d.progStep))
  else if ('progAnswer' in d) editFinder(Number(d.progAnswer))
  else if ('progEdit' in d) editFinder(0)
  else if ('progReset' in d) resetFinder()
  else if ('progBrief' in d) exportFinderBrief()
  else if ('progResults' in d) finderResults()
  else if ('progCompare' in d) {
    comparisonFromFinder = panel.open && panel.classList.contains('finderDialog')
    programCompare = d.progCompare ? d.progCompare.split(',') : ['blue', 'cvp', 'fairwind']
    comparePrograms()
  } else if ('progGo' in d || 'progBrowse' in d) {
    const fromFinder = panel.open && panel.classList.contains('finderFlow')
    const fromComparison = panel.open && panel.classList.contains('programCompare')
    goProgram(d.progGo || d.progBrowse, fromFinder ? finderAnswers : fromComparison ? comparisonAnswers() : {})
  } else if ('progExport' in d) exportProgramBrief()
  else return false
  return true
}
