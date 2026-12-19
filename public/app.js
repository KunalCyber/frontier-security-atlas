'use strict'
const $ = (s) => document.querySelector(s)
const modelsById = new Map(catalog.map((model) => [model.id, model]))
const byId = (id) => modelsById.get(id)
const icon = (name, w = 20) =>
  `<svg width="${w}" height="${w}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">${icons[name]}</svg>`
const esc = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (k) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[k],
  )
const link = (url, label, c = 'textLink') =>
  /^https:\/\//i.test(url)
    ? `<a class="${c}" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}${icon('arrow-up-right', 16)}</a>`
    : `<span class="muted">${esc(label)}</span>`
function store(key, value) {
  if (!preferences.save(key, value)) notify('Storage unavailable. Changes last for this tab only.')
}
let hideToast
function notify(msg) {
  const t = $('#toast')
  t.textContent = msg
  t.hidden = false
  clearTimeout(hideToast)
  hideToast = setTimeout(() => (t.hidden = true), 2500)
}
const priceFormat = new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 4 })
const compareNames = new Intl.Collator('en', { numeric: true }).compare
const usd = (n) => '$' + priceFormat.format(n)
const date = new Date(reviewed + 'T12:00Z').toLocaleDateString('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
})
const metadata = [
  ['models', 'Model index', 'layout-grid', 'Compare model access, API prices and performance.'],
  [
    'access',
    'Access programs',
    'key-round',
    'Find the right application for your organization or a client service.',
  ],
  [
    'benchmarks',
    'Benchmarks',
    'chart-no-axes-column',
    'Compare results from the same test and evaluation setup.',
  ],
  ['weights', 'Open weights', 'layers', 'Review model cards, licenses and evidence for self-hosting.'],
  [
    'repos',
    'Security toolkit',
    'folder-git-2',
    'A repository is a project’s home on GitHub. Use this directory to find tools for testing software, checking AI and investigating incidents.',
  ],
  [
    'platforms',
    'AI security testing',
    'badge-check',
    'Test the AI itself. Can a chatbot expose private data? Can an agent take an action without permission? These tools help you check before release.',
  ],
  [
    'risk',
    'Abliterated models',
    'shield-check',
    'Abliterated models are AI models changed to refuse fewer requests. These changes can also weaken safety checks.',
  ],
  ['saved', 'Saved models', 'bookmark', 'Your shortlist is saved on this device.'],
  ['methodology', 'Methodology', 'book-open', 'What the index measures and where the evidence comes from.'],
]
const pages = Object.fromEntries(
  metadata.map(([id, name, icon, summary]) => [
    id,
    [name, icon, id === 'models' ? 'Frontier AI for Cybersecurity' : name, summary],
  ]),
)
const main = $('#main'),
  panel = $('#panel'),
  find = $('#find')
let section = 'models',
  lab = '',
  filters = {},
  sorting = null,
  chosen = [],
  comparison = [],
  previous = null
let category = '',
  view = 'chart',
  partnerTab = false,
  repoGroup = '',
  repoSort = 'stars',
  collection = '',
  testArea = '',
  pendingSearch = ''
let activeBench = 0,
  benchModel = '',
  pinned = null,
  inspected = '',
  collapsed = false
const inspector = $('#inspect'),
  small = matchMedia('(max-width: 950px)'),
  compact = matchMedia('(max-width: 1239px)')
const modelPages = ['models', 'weights', 'saved']
const saved = preferences.savedModels(byId)
const slotIds = () =>
  section === 'weights'
    ? catalog.filter((m) => m.license)
    : section === 'saved'
      ? catalog.filter((m) => saved.has(m.id))
      : catalog
const million = (n) => n.toLocaleString('en-US')
const numberScores = benchmarks.reduce((sum, b) => sum + Object.keys(b.values).length, 0)
const score = (b, id) =>
  (b.short === 'CWE-bench v2' ? b.values[id].toFixed(1) : String(b.values[id])) + b.unit
const coverage = (m) => benchmarks.filter((b) => b.values[m.id] != null)
const stamp = (s) => `<span class="caps">${s}</span>`
const ruleTitle = (s, extra = '') => `<div class="ruleTitle"><h2>${s}</h2>${extra}</div>`
const noData = () => blank('No matching results')
function currentRoute() {
  if (activeGuide()) return { page: 'access' }
  const model = /^#benchmarks\/model\/([a-zA-Z0-9_-]+)(?:\/(\d+))?$/.exec(location.hash)
  if (model && byId(model[1])) return { page: 'benchmarks', model: model[1], test: model[2] }
  const test = /^#benchmarks\/test\/(\d+)$/.exec(location.hash)
  if (test) return { page: 'benchmarks', test: test[1] }
  const filter = /^#platforms\/(open|paid)$/.exec(location.hash)
  if (filter) return { page: 'platforms', filter: filter[1] }
  const page = location.hash.slice(1)
  return { page: Object.hasOwn(pages, page) ? page : 'models' }
}
function setCollection(value) {
  collection = value
  repoGroup = ''
  if (section === 'platforms') {
    const hash = value ? '#platforms/' + value : '#platforms'
    if (location.hash !== hash) history.pushState(null, '', hash)
  }
}
const directorySizes = {
  repos: projects.length + testingProjects.length + aiTestProjects.length,
  platforms: aiTestProjects.length + commercialTests.length,
}
const nav = (k) => {
  const count =
    k === 'saved'
      ? '<span id="count"></span>'
      : directorySizes[k]
        ? `<span class="sizeNote" title="${k === 'repos' ? 'GitHub projects' : 'AI testing listings'}">${directorySizes[k]}</span>`
        : ''
  return `<a href="#${k}" class="nav" data-view="${k}">${icon(pages[k][1], 18)}${pages[k][0]}${count}</a>`
}
$('#navigation').innerHTML =
  stamp('Explore') +
  ['models', 'benchmarks', 'weights'].map(nav).join('') +
  stamp('Resources') +
  nav('access') +
  `<button class="nav" id="railFinder" data-prog-find aria-haspopup="dialog">${compassMark(18)}Program Finder${icon('chevron-right', 15)}</button>` +
  ['repos', 'platforms', 'risk', 'saved'].map(nav).join('')
$('#smallSearch').insertAdjacentHTML(
  'beforebegin',
  `<button class="iconBtn" id="quickFinder" data-prog-find aria-haspopup="dialog" aria-label="Program Finder" title="Program Finder">${compassMark(19)}</button>`,
)
$('#bottom').innerHTML =
  nav('methodology') +
  `<button class="nav" id="theme"></button><span class="navUpdated">Last updated ${date}</span>`
$('#magnify').innerHTML = $('#smallSearch').innerHTML = icon('search', 17)
$('#hotkey').textContent = /Mac|iPhone|iPad/.test(navigator.platform) ? '⌘ K' : 'Ctrl K'
$('#top .date').textContent = 'Last updated ' + date
function theme() {
  const dark = document.documentElement.dataset.theme === 'dark'
  $('#theme').innerHTML =
    icon(dark ? 'moon' : 'sun', 18) + (dark ? 'Dark mode' : 'Light mode') + icon('chevron-down', 14)
  $('#switchTheme').innerHTML = icon(dark ? 'moon' : 'sun', 18)
  for (const b of [$('#theme'), $('#switchTheme')])
    b.title = 'Switch to ' + (dark ? 'light' : 'dark') + ' mode'
  const eagle = $('#tabArt').innerHTML.replace('currentColor', dark ? '#C9A875' : '#164CCE')
  $('#logoTab').href = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(eagle)
}
$('#theme').onclick = $('#switchTheme').onclick = () => {
  const h = document.documentElement
  h.dataset.theme = h.dataset.theme === 'dark' ? 'light' : 'dark'
  store('theme', h.dataset.theme)
  theme()
}
theme()
function updateNav() {
  document.querySelectorAll('a[data-view]').forEach((el) => {
    if (el.hash === '#' + section) el.setAttribute('aria-current', 'page')
    else el.removeAttribute('aria-current')
  })
  $('#count').textContent = saved.size || ''
  $('#crumbs').innerHTML =
    `<span>Directory</span>${icon('chevron-right', 15)}<strong>${pages[section][0]}</strong>`
}
function syncShell() {
  const modal = !!inspected && compact.matches,
    opened = document.body.classList.contains('menuOpen')
  document.body.classList.toggle('inspecting', !!inspected)
  document.body.classList.toggle('railHidden', !small.matches && collapsed)
  $('#shade').hidden = !modal
  $('#cover').hidden = !opened
  $('#rail').inert = modal || (small.matches ? !opened : collapsed)
  $('.workspace').inert = modal || opened
  const profiles = $('.profiles')
  const updated = small.matches ? $('#bottom .navUpdated') : $('#top .date')
  if (updated.nextElementSibling !== profiles) updated.after(profiles)
  const detached = small.matches || collapsed
  const box = $('.search'),
    target = detached ? $('.mobileFind') : $('#rail')
  if (box.parentElement !== target) {
    if (detached) target.appendChild(box)
    else target.insertBefore(box, $('#navigation'))
  }
  $('.mobileFind').hidden =
    !detached || section === 'methodology' || (!find.value && !document.body.classList.contains('searchOpen'))
  $('#menu').setAttribute('aria-expanded', small.matches ? opened : !collapsed)
  $('#menu').innerHTML = icon(small.matches ? 'menu' : 'columns-2', 19)
  inspector.setAttribute('role', modal ? 'dialog' : 'complementary')
  if (modal) inspector.setAttribute('aria-modal', 'true')
  else inspector.removeAttribute('aria-modal')
}
function menu(open) {
  document.body.classList.toggle('menuOpen', open && small.matches)
  syncShell()
  if (open && small.matches) $('#navigation a').focus()
}
$('#menu').onclick = () => {
  if (!small.matches) collapsed = !collapsed
  menu(small.matches)
}
$('#cover').onclick = () => {
  menu(false)
  $('#menu').focus()
}
small.addEventListener('change', () => menu(false))
compact.addEventListener('change', syncShell)
function searchFocus() {
  if (section === 'methodology') {
    location.hash = 'models'
    window.addEventListener('hashchange', searchFocus, { once: true })
    return
  }
  closeDetails(false)
  document.body.classList.add('searchOpen')
  menu(false)
  find.select()
}
$('#smallSearch').onclick = () => {
  if (!$('.mobileFind').hidden) {
    document.body.classList.remove('searchOpen')
    find.value = ''
    syncShell()
    draw()
  } else searchFocus()
}
function reset() {
  programLab = ''
  lab = ''
  filters = {}
  sorting = null
  find.value = ''
  chosen = []
  repoGroup = ''
  collection = ''
  testArea = ''
  category = ''
  benchModel = ''
}
function enter() {
  if (panel.open) panel.close()
  document.body.classList.remove('searchOpen')
  closeDetails(false)
  menu(false)
  const route = currentRoute()
  section = route.page
  reset()
  if (section === 'benchmarks') {
    view = 'chart'
    benchModel = route.model || ''
    const study = benchmarks.findIndex(b => b.guideId === Number(route.test))
    activeBench = study < 0 ? preferredBenchmark(benchModel) : study
  }
  collection = route.filter || ''
  partnerTab = false
  find.value = pendingSearch
  pendingSearch = ''
  syncShell()
  const hint = {
    models: 'Search',
    risk: 'Find provider',
    repos: 'Find project',
    platforms: 'Find platform',
    benchmarks: 'Model or test',
    access: 'Find program',
    weights: 'Find weights',
    saved: 'Find saved',
  }
  find.placeholder = hint[section] || 'Search'
  find.setAttribute(
    'aria-label',
    section === 'models' ? 'Search models, providers, platforms and projects'
      : section === 'benchmarks' ? 'Find a model or test' : find.placeholder,
  )
  $('.search').hidden = section === 'methodology'
  document.title = pages[section][2] + ' · Frontier Security Atlas'
  if (activeGuide()) goProgram(activeGuide())
  else {
    draw()
    window.scrollTo(0, 0)
    if (location.hash === '#finder') {
      history.replaceState(null, '', '#models')
      launchFinder()
    }
  }
}
window.addEventListener('hashchange', () => {
  enter()
  if (!activeGuide() && !panel.open) main.focus({ preventScroll: true })
})
const norm = (s) =>
  String(s)
    .normalize('NFKD')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '')
const includes = (...parts) => {
  if (!find.value) return true
  const txt = norm(parts.join(' '))
  return find.value
    .trim()
    .split(/\s+/)
    .every((w) => txt.includes(norm(w)))
}
const filterCount = () => Object.values(filters).filter(Boolean).length
function matches(m, f = filters, providerTab = lab) {
  const r = routes[m.route]
  return (
    (!providerTab ||
      (providerTab === 'other'
        ? !['openai', 'anthropic', 'google', 'microsoft'].includes(m.lab)
        : m.lab === providerTab)) &&
    (!f.delivery ||
      m.delivery === f.delivery ||
      (f.delivery === 'Open weights' && m.license) ||
      (f.delivery === 'API' && m.rates)) &&
    (!f.focus || m.focus === f.focus) &&
    (!f.provider ||
      (f.provider === 'other'
        ? !['openai', 'anthropic', 'google', 'microsoft'].includes(m.lab)
        : m.lab === f.provider)) &&
    (!f.audience || m.individual) &&
    (!f.rates || m.rates) &&
    includes(
      m.name,
      m.lab,
      labs[m.lab],
      r.name,
      m.access?.name || '',
      r.partner || '',
      m.delivery,
      m.requirement,
      m.summary,
      m.route,
      m.focus,
      m.license,
      m.general ? 'general' : '',
      coverage(m)
        .map((b) => b.test)
        .join(' '),
    )
  )
}
const candidates = () => slotIds().filter((m) => matches(m))
const countFor = (b, list) => list.reduce((n, m) => n + Number(b.values[m.id] != null), 0)
const resultsCount = (b) => Object.keys(b.values).length
function bestCovered(list) {
  let best = 0,
    max = 0
  benchmarks.forEach((b, i) => {
    if (b.unranked) return
    const hits = countFor(b, list)
    if (hits > max || (hits === max && hits > 0 && resultsCount(b) > resultsCount(benchmarks[best]))) {
      best = i
      max = hits
    }
  })
  return best
}
function rankCompare(b, a, c) {
  const av = b.values[a.id],
    cv = b.values[c.id]
  const byName = compareNames(a.name, c.name)
  if (av == null || cv == null) return Number(av == null) - Number(cv == null) || byName
  return (
    (b.unranked
      ? Object.keys(b.values).indexOf(a.id) - Object.keys(b.values).indexOf(c.id)
      : (av - cv) * (b.lower ? 1 : -1)) || byName
  )
}

function rows() {
  const result = candidates()
  const rank = pinned == null ? featuredOrder : (a, c) => rankCompare(benchmarks[pinned], a, c)
  return result.sort((a, c) => {
    if (!sorting) return rank(a, c)
    const k = sorting.field
    if (k === 'name') return compareNames(a.name, c.name) * sorting.dir
    if (!a.rates || !c.rates) return Number(!a.rates) - Number(!c.rates) || rank(a, c)
    return (a.rates[k] - c.rates[k]) * sorting.dir || rank(a, c)
  })
}
const scoredCount = (list) => list.reduce((n, m) => n + Number(featured.has(m.id)), 0)
const testLabel = (b) =>
  b.short === 'CWE-bench v2'
    ? b.short + ' · ' + (b.measure === 'Pass@4' ? '4 attempts' : '1 attempt')
    : b.test
const indexTest = (m) => (pinned === null ? featured.get(m.id)?.test : benchmarks[pinned])
const studyNote = (b) =>
  ({
    'CWE-bench v2 · Pass@1': 'Code repair',
    'CVE Rediscovery': 'Security research',
    'Customer alerts': 'Alert accuracy',
    'CyberGym-E2E': 'Tasks solved',
    ExploitGym: 'Task success',
    'UK AISI · expert challenges': 'Expert tasks',
    'CTI-Reasoning · Cisco Reasoning': 'Threat analysis',
    'CTI-MCQA · Cisco Instruct': 'Threat intelligence',
    'SOCBench · classifier': 'Projected F1',
    'SOCBench · verdict': 'Verdict F1',
    'CTI-MCQ': 'Dream · 30B study',
    'CTI-MCQ · 8B study': 'Dream · 8B study',
    'CTI-MCQ · BeyondCTI': 'BeyondCTI study',
    'SEC-Bench Pro · GPT-6.3 study': 'GPT-6.3 study',
    'SEC-Bench Pro · GPT-6 study': 'GPT-6 study',
    'Prompt Guard · recall': 'Recall',
    'Report entities': 'F1',
    'Injection detection': 'F1',
    'CyberMetric · Merged': 'Merged study',
    'CyberMetric · 70B': '70B study',
  })[b.test] || ''
const extraMarks = {
  deepseek:
    '<svg height="1em" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>DeepSeek</title><path d="M23.748 4.482c-.254-.124-.364.113-.512.234-.051.039-.094.09-.137.136-.372.397-.806.657-1.373.626-.829-.046-1.537.214-2.163.848-.133-.782-.575-1.248-1.247-1.548-.352-.156-.708-.311-.955-.65-.172-.241-.219-.51-.305-.774-.055-.16-.11-.323-.293-.35-.2-.031-.278.136-.356.276-.313.572-.434 1.202-.422 1.84.027 1.436.633 2.58 1.838 3.393.137.093.172.187.129.323-.082.28-.18.552-.266.833-.055.179-.137.217-.329.14a5.526 5.526 0 01-1.736-1.18c-.857-.828-1.631-1.742-2.597-2.458a11.365 11.365 0 00-.689-.471c-.985-.957.13-1.743.388-1.836.27-.098.093-.432-.779-.428-.872.004-1.67.295-2.687.684a3.055 3.055 0 01-.465.137 9.597 9.597 0 00-2.883-.102c-1.885.21-3.39 1.102-4.497 2.623C.082 8.606-.231 10.684.152 12.85c.403 2.284 1.569 4.175 3.36 5.653 1.858 1.533 3.997 2.284 6.438 2.14 1.482-.085 3.133-.284 4.994-1.86.47.234.962.327 1.78.397.63.059 1.236-.03 1.705-.128.735-.156.684-.837.419-.961-2.155-1.004-1.682-.595-2.113-.926 1.096-1.296 2.746-2.642 3.392-7.003.05-.347.007-.565 0-.845-.004-.17.035-.237.23-.256a4.173 4.173 0 001.545-.475c1.396-.763 1.96-2.015 2.093-3.517.02-.23-.004-.467-.247-.588zM11.581 18c-2.089-1.642-3.102-2.183-3.52-2.16-.392.024-.321.471-.235.763.09.288.207.486.371.739.114.167.192.416-.113.603-.673.416-1.842-.14-1.897-.167-1.361-.802-2.5-1.86-3.301-3.307-.774-1.393-1.224-2.887-1.298-4.482-.02-.386.093-.522.477-.592a4.696 4.696 0 011.529-.039c2.132.312 3.946 1.265 5.468 2.774.868.86 1.525 1.887 2.202 2.891.72 1.066 1.494 2.082 2.48 2.914.348.292.625.514.891.677-.802.09-2.14.11-3.054-.614zm1-6.44a.306.306 0 01.415-.287.302.302 0 01.2.288.306.306 0 01-.31.307.303.303 0 01-.304-.308zm3.11 1.596c-.2.081-.399.151-.59.16a1.245 1.245 0 01-.798-.254c-.274-.23-.47-.358-.552-.758a1.73 1.73 0 01.016-.588c.07-.327-.008-.537-.239-.727-.187-.156-.426-.199-.688-.199a.559.559 0 01-.254-.078c-.11-.054-.2-.19-.114-.358.028-.054.16-.186.192-.21.356-.202.767-.136 1.146.016.352.144.618.408 1.001.782.391.451.462.576.685.914.176.265.336.537.445.848.067.195-.019.354-.25.452z" fill="#4D6BFE"></path></svg>',
  mistral:
    '<svg height="1em" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Mistral</title><path d="M3.428 3.4h3.429v3.428H3.428V3.4zm13.714 0h3.43v3.428h-3.43V3.4z" fill="gold"></path><path d="M3.428 6.828h6.857v3.429H3.429V6.828zm10.286 0h6.857v3.429h-6.857V6.828z" fill="#FFAF00"></path><path d="M3.428 10.258h17.144v3.428H3.428v-3.428z" fill="#FF8205"></path><path d="M3.428 13.686h3.429v3.428H3.428v-3.428zm6.858 0h3.429v3.428h-3.429v-3.428zm6.856 0h3.43v3.428h-3.43v-3.428z" fill="#FA500F"></path><path d="M0 17.114h10.286v3.429H0v-3.429zm13.714 0H24v3.429H13.714v-3.429z" fill="#E10500"></path></svg>',
  cisco:
    '<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title>Cisco</title><path fill="#0999D5" d="M16.331 18.171V17.06l-.022.01c-.25.121-.522.19-.801.203a1.186 1.186 0 01-.806-.237 1.038 1.038 0 01-.352-.498 1.21 1.21 0 01-.023-.667c.052-.225.178-.426.357-.569.16-.134.355-.218.562-.242a1.85 1.85 0 011.061.198l.024.013v-1.117l-.051-.014a2.862 2.862 0 00-1.011-.132 2.34 2.34 0 00-.903.206c-.287.132-.54.327-.739.571a2.221 2.221 0 00-.04 2.705c.295.378.709.645 1.175.756.491.12 1.006.102 1.487-.052l.082-.023M5.336 18.171V17.06l-.022.01c-.25.121-.522.19-.801.203a1.183 1.183 0 01-.806-.237 1.03 1.03 0 01-.351-.498 1.202 1.202 0 01-.024-.667c.052-.225.177-.426.357-.569.16-.134.355-.218.562-.242a1.85 1.85 0 011.061.198l.024.013v-1.117l-.051-.014a2.862 2.862 0 00-1.011-.132 2.344 2.344 0 00-.903.206 2.08 2.08 0 00-.74.571 2.224 2.224 0 00-.041 2.705 2.11 2.11 0 001.176.756c.491.12 1.005.102 1.487-.052l.083-.023M9.26 17.249l-.004.957.07.012c.22.041.441.069.664.085.195.019.391.022.587.012.187-.014.372-.049.551-.104.21-.06.405-.163.571-.305a1.16 1.16 0 00.333-.478 1.31 1.31 0 00-.007-.96 1.068 1.068 0 00-.298-.414 1.261 1.261 0 00-.438-.255l-.722-.268a.388.388 0 01-.197-.188.245.245 0 01.008-.219.382.382 0 01.154-.142.798.798 0 01.257-.074c.153-.022.308-.021.46.005.18.02.358.051.533.096l.038.008v-.883l-.069-.015a4.749 4.749 0 00-.543-.097 2.844 2.844 0 00-.714-.003c-.3.027-.585.143-.821.33-.16.126-.281.293-.351.484-.104.29-.105.608 0 .899.054.145.14.274.252.381.097.093.207.173.327.236.157.084.324.149.497.195.057.017.114.035.17.054l.085.031.024.01c.084.03.162.078.226.14.045.042.08.094.101.151a.325.325 0 01.001.161.339.339 0 01-.166.198.856.856 0 01-.275.086 2.032 2.032 0 01-.427.021 5.208 5.208 0 01-.557-.074 9.195 9.195 0 01-.287-.067l-.033-.006zm-2.475.995h1.05v-4.167h-1.05v4.167zm12.162-2.936a1.095 1.095 0 011.541.158 1.094 1.094 0 01-.157 1.541l-.017.014a1.096 1.096 0 01-1.367-1.713m-1.525.854a2.193 2.193 0 002.666 2.107 2.139 2.139 0 00.701-3.937 2.207 2.207 0 00-3.367 1.83M22.961 10.728a.52.52 0 001.039 0V9.573a.52.52 0 00-1.039 0v1.155M20.117 10.728a.522.522 0 001.041 0V8.139a.521.521 0 00-1.04 0v2.589M17.231 11.771a.521.521 0 001.039 0V6.17a.52.52 0 00-1.039 0v5.601M14.393 10.728a.521.521 0 001.04 0V8.139a.52.52 0 00-1.039 0v2.589M11.494 10.728a.522.522 0 001.039 0V9.573a.52.52 0 00-1.039 0v1.155M8.624 10.728a.52.52 0 001.039 0V8.139a.52.52 0 00-1.039 0v2.589M5.737 11.771a.52.52 0 001.039 0V6.17a.52.52 0 00-1.039 0v5.601M2.876 10.728a.522.522 0 001.04 0V8.139a.52.52 0 00-1.039 0v2.589M0 10.728a.521.521 0 001.039 0V9.573a.52.52 0 00-1.039 0v1.155"/></svg>',
}
const labAssets = {
  ris: 'brand/labs/ris.jpeg',
  dream: 'brand/labs/dream.png',
  beyond: 'brand/labs/beyond.png',
  lily: 'brand/labs/lily.png',
  trend: 'brand/labs/trend.png',
  protect: 'brand/labs/protect.png',
  zai: 'brand/labs/zai.png',
  tempo: 'brand/labs/tempo.png',
  aws: 'brand/labs/aws.svg',
  meta: 'brand/labs/meta.svg',
  qwen: 'brand/labs/qwen.svg',
  ibm: 'brand/labs/ibm.svg',
}
function logo(m) {
  const img = m.lab === 'google' ? 'gemini.svg' : labAssets[m.lab]
  return `<span class="labmark ${m.lab}">${img ? `<img src="${img}" alt="">` : logos[m.lab] || extraMarks[m.lab] || `<span class="glyph">${esc(labs[m.lab]?.slice(0, 2) || '·')}</span>`}</span>`
}
const title = (m) =>
  `<button class="model" data-info="${m.id}">${logo(m)}<span class="labcopy"><strong>${m.name}</strong><span>${labs[m.lab]}</span></span></button>`
const routeUrl = (m) => (m.license && !m.rates ? m.source : (m.access || routes[m.route]).link)
const cost = (m, i) =>
  m.rates
    ? usd(m.rates[i])
    : m.license
      ? 'Self-hosted'
      : m.delivery === 'Product'
        ? 'Quote'
        : 'Unlisted'
const routeLink = (m, detail = false) => {
  const r = m.access || routes[m.route],
    label = m.license && !m.rates ? (m.gated ? 'Request weights' : 'Model card') : detail ? r.action : r.name
  return link(routeUrl(m), label, detail ? 'textLink' : 'programLink').replace(
    '<a ',
    `<a title="${esc(m.license ? label : r.action)}" `,
  )
}
function blank(msg = 'No matching results', action = 'clear', label = 'Clear search and filters') {
  return `<div class="blank">${icon('search', 28)}<h2>${msg}</h2><button data-act="${action}" class="plain">${label}</button></div>`
}
function tabs(group, entries, current) {
  const buttons = entries.map(([id, name, count]) => {
    const total = count == null ? '' : ' <span>' + esc(count) + '</span>'
    return `<button data-${group}="${esc(id)}" aria-pressed="${id === current}">${esc(name)}${total}</button>`
  })
  const bar = `<div class="tabgroup" data-tabs="${group}">${buttons.join('')}</div>`
  const label = {
    lab: 'Select model group',
    category: 'Select benchmark category',
    collection: section === 'platforms' ? 'Select platform group' : 'Select repository group',
  }[group]
  if (!label) return bar
  const choices = entries.map(([id, name, count]) => [id, count == null ? name : name + ' ' + count])
  return bar + `<select class="compactSelect" data-switch="${group}" aria-label="${label}">${options(Object.fromEntries(choices), current)}</select>`
}

function sortHead(id, label, cl = '') {
  const on = sorting?.field === id
  return `<th scope="col" class="${cl}" aria-sort="${on ? (sorting.dir > 0 ? 'ascending' : 'descending') : 'none'}"><button class="sort" data-sort="${id}">${label}${icon(on ? (sorting.dir === 1 ? 'arrow-up' : 'arrow-down') : 'chevrons-up-down', 13)}</button></th>`
}
function labsBar(list) {
  const state = lab || filters.provider || ''
  const groups = [
    ['', 'All models'],
    ['openai', 'OpenAI'],
    ['anthropic', 'Anthropic'],
    ['google', 'Google'],
    ['microsoft', 'Microsoft'],
    ['other', 'Other labs'],
  ]
  if (state && !groups.some((g) => g[0] === state)) groups.push([state, labs[state]])
  return `<div class="tabs labTabs">${section === 'models' ? tabs('lab', groups, state) : `<span class="total">${list.length} ${list.length === 1 ? 'model' : 'models'}</span>`}
 <button class="secondary filter" data-act="filters">${icon('sliders-horizontal', 16)}Filters${filterCount() ? `<b>${filterCount()}</b>` : ''}</button></div>`
}
const rankMethod = `<p>We put the models a security team should evaluate first at the top. This is an editorial recommendation. A percentage from one task cannot establish who won a different test.</p>
 <p><strong>What matters</strong> We look for evidence across code review, investigation and alert triage. We consider access, deployment fit, cost and whether a newer version has stronger evidence on the same tests.</p>
 <p><strong>Specialists</strong> A prompt filter or a network classifier can excel at one job. Those models have their own section, followed by versions awaiting evidence.</p>`
function explainOrder() {
  dialog(
    'Why this order?',
    `<div class="recommendNote">${rankMethod}
    <h3>The security shortlist</h3>
    <ol>${priorities[0].ids.map((id) => `<li><strong>${byId(id).name}</strong><p>${selectionReasons[id]}</p></li>`).join('')}</ol>
    <p>Choose one test in the benchmark menu for a measured ranking. Open a model for its study, prices and eligibility.</p>
  </div>`,
  )
}
function benchPicker(list) {
  const mixed = pinned === null,
    current = benchmarks[pinned]
  const count = mixed ? scoredCount(list) : countFor(current, list)
  const opts = benchmarks
    .map((b, i) => ({ b, i, n: countFor(b, list) }))
    .sort((a, b) => b.n - a.n || a.i - b.i)
  const sortLabel =
    sorting?.field === 'name' ? 'Model name' : sorting?.field === 0 ? 'Input price' : 'Output price'
  const selectTitle = mixed ? (sorting ? 'By model' : 'Recommended') : testLabel(current)
  const why =
    mixed && !sorting
      ? `<button class="rankHelp" data-act="ranking" aria-label="Why this order?">${icon('info', 15)}<span>Why this order?</span></button>`
      : ''
  return `<div class="benchContext">
 <div class="metricControl"><label class="picker">${icon('chart-no-axes-column', 16)}<strong>${selectTitle}</strong>${icon('chevron-down', 14)}
 <select id="metric" aria-label="Use the recommended order or rank on one benchmark"><option value="auto" ${mixed ? 'selected' : ''}>Recommended · benchmark by model</option>
 <optgroup label="Rank on one test">${opts.map(({ b, i, n }) => `<option value="${i}" ${pinned === i ? 'selected' : ''}>${testLabel(b)} · ${b.publisher} (${n}/${list.length})</option>`).join('')}</optgroup></select></label>
 ${mixed ? `${why}<span class="coverage">${count} of ${list.length} scored</span>${count ? `<button class="toChart" data-test="${bestCovered(list)}" title="View the test with the most matching results">Compare on one test ${icon('arrow-up-right', 14)}</button>` : ''}` : `<button class="coverage" data-test="${pinned}" title="Compare on one benchmark">${count} of ${list.length} scored ${icon('arrow-up-right', 14)}</button>`}</div>
 <button class="units" data-act="pricing">USD per 1M tokens ${icon('info', 14)}</button></div>
 ${!mixed || sorting ? `<div class="applied">${sorting ? 'Sorted by ' + sortLabel.toLowerCase() : count ? 'One benchmark across all models' : 'No results for this test in the current selection'}. ${action('auto', 'Restore recommended order')}</div>` : ''}
 ${current?.unranked ? '<p class="warning">Study conditions differ. Results are shown in source order without ranks.</p>' : ''}`
}
function featuredRating(m) {
  const picked = featured.get(m.id)
  if (!picked) return `<button class="missing" data-info="${m.id}">No result</button>`
  const { test: b, label } = picked
  const note = studyNote(b)
  const description = `${b.test} · ${b.publisher} · ${b.metric} · ${score(b, m.id)}`
  return `<button class="byModel" data-info="${m.id}" title="${esc(description)}" aria-label="Inspect ${esc(m.name)}, ${esc(description)}"><span>${label}${note ? `<small>${note}</small>` : ''}</span><b>${score(b, m.id)}</b></button>`
}
function indexTable(list) {
  const mixed = pinned === null,
    b = benchmarks[pinned ?? 0]
  if (!list.length)
    return section === 'saved' && !saved.size
      ? blank('No saved models yet', 'browse', 'Browse the model index')
      : noData()
  const count = mixed ? scoredCount(list) : countFor(b, list)
  const label = b.short || b.test.split(' · ')[0]
  return `<table class="catalog${mixed ? ' featured' : ''}"><caption class="sr">Security models. Rates in USD per million tokens. ${mixed ? 'Scores are comparable only within the same evaluation.' : 'Scores use ' + b.test + '.'}</caption>
 <thead><tr><th class="tick"><span class="sr">Compare</span></th>${sortHead('name', 'Model')}<th class="program">Access</th>${sortHead(0, 'Input', 'num')}${sortHead(1, 'Output', 'num')}
 ${mixed ? `<th class="result" aria-sort="none"><button class="sort" data-act="best" title="${sorting ? 'Restore recommended order' : 'Select one benchmark to rank on the same task'}"><span>Benchmark</span>${icon(sorting ? 'chevrons-up-down' : 'chevron-down', 14)}</button></th>` : `<th class="result" aria-sort="${sorting || b.unranked ? 'none' : b.lower ? 'ascending' : 'descending'}"><button class="sort" data-act="best" title="${sorting ? 'Restore benchmark ranking' : b.test + ' · ' + scoresLabel(b)}"><span>${b.measure || label}</span>${icon(sorting ? 'chevrons-up-down' : b.unranked ? 'info' : b.lower ? 'arrow-up' : 'arrow-down', 14)}</button></th>`}
 <th class="out"><span class="sr">Save</span></th></tr></thead>
 <tbody>${list
   .map((m, i) => {
     const v = b.values[m.id],
       missing = v == null,
       hasPrice = !!m.rates
     const showSection = mixed && !sorting && i > 0 && placement(m).band !== placement(list[i - 1]).band
     const divider = showSection
       ? `<tr class="break groupBreak"><th colspan="7" scope="rowgroup">${placement(m).label} <span>${list.filter((item) => placement(item).band === placement(m).band).length}</span></th></tr>`
       : !mixed && !sorting && i === count && i > 0
         ? `<tr class="break"><th colspan="7" scope="rowgroup">No result for ${b.test} <span>${list.length - count}</span></th></tr>`
         : ''
     const price = [0, 1]
       .map(
         (j) =>
           `<td class="num ${hasPrice ? '' : 'muted'}" data-field="${j ? 'Output' : 'Input'}" title="${hasPrice ? m.priceNote || 'USD per 1M tokens' : cost(m)}">${hasPrice ? cost(m, j) : m.delivery === 'Product' ? 'Quote' : '—'}</td>`,
       )
       .join('')
     const p = mixed
       ? featuredRating(m)
       : missing
         ? `<button class="missing" data-info="${m.id}" title="Inspect available evidence">${coverage(m).length ? 'Other tests' : 'No result'}</button>`
         : `<button class="rating" data-info="${m.id}" aria-label="Inspect ${m.name}, ${b.test}, ${score(b, m.id)}"><span class="scale"><svg aria-hidden="true" width="${Math.min(100, (100 * v) / b.max)}%"></svg></span><b>${score(b, m.id)}</b></button>`
     return `${divider}<tr data-row="${m.id}" class="${m.id === inspected ? 'selected' : ''}">
  <td class="tick"><input type="checkbox" data-pick="${m.id}" aria-label="Compare ${m.name}" ${chosen.includes(m.id) ? 'checked' : ''}></td>
  <th scope="row">${title(m)}</th><td class="program">${routeLink(m)}${m.priceNote ? `<small>${m.priceNote}</small>` : ''}</td>
  ${price}<td class="result" data-field="${mixed ? 'Benchmark' : b.measure || label}">${p}</td>
  <td class="out"><button data-save="${m.id}" class="mark" aria-label="Save ${m.name}" title="Save ${m.name}" aria-pressed="${saved.has(m.id)}">${icon('bookmark', 17)}</button></td></tr>`
   })
   .join('')}</tbody></table>`
}
function records(list, other) {
  const summary = [
    filters.focus,
    filters.delivery,
    filters.audience && 'Individual access',
    filters.rates && 'Published price',
    labs[filters.provider] || (filters.provider === 'other' && 'Other labs'),
  ].filter(Boolean)
  return `${labsBar(list)}${summary.length ? `<div class="applied">${summary.join(' · ')}${action('clear', 'Reset')}</div>` : ''}
 ${other}${list.length ? benchPicker(list) : ''}
 ${chosen.length ? `<div class="shortlist">${chosen.map((id) => `<button data-remove="${id}" aria-label="Remove ${byId(id).name}">${byId(id).name}${icon('x', 14)}</button>`).join('')}${action('compare', 'Compare ' + icon('arrow-right', 15))}</div>` : ''}
 ${!list.length && other ? '' : indexTable(list)}
 ${list.length ? `<div class="tableNote"><span>${list.length} of ${slotIds().length} models</span><a class="plain" href="#methodology">Methodology ${icon('arrow-right', 14)}</a></div>` : ''}`
}
const action = (name, label, style = 'plain') =>
  `<button class="${style}" data-act="${name}">${label}</button>`
const modelPills = (arr) =>
  `<div class="modelLinks">${arr.map((m) => `<button class="modelLink" data-info="${m.id}">${m.name}${icon('chevron-right', 15)}</button>`).join('')}</div>`
const extList = (items) =>
  `<div class="extList">${items.map(([title, url]) => link(url, title)).join('')}</div>`
function guideDetails(id, mini = false) {
  const r = routes[id],
    g = accessGuides[id]
  if (!g) return `<p>${r.external}</p>`
  const evidence = [
    ['Program details', r.source],
    ...(g.sources || []),
    ...(r.partner ? [[r.partner, r.partnerUrl]] : []),
  ]
  const items = mini ? [['Who can apply', g.who], ['What to prepare', g.prepare], ...g.details] : g.details
  return `<div class="guideText">${items
    .concat([['Use and restrictions', r.external]])
    .map(([k, v]) => `<p><strong>${k}</strong>${v}</p>`)
    .join('')}</div>
  ${mini && r.other ? extList(r.other) : ''}${extList(evidence)}`
}
const areaIntro = {
  'Code security':
    'Can the model spot problems in software, explain them or help fix them? Each test checks a different part of that job.',
  Detection:
    'Can the model tell a real security incident from a false alarm and help an analyst work out what happened?',
  'Threat intelligence':
    'Can the model turn security reports into useful facts, such as which software is affected, how an incident happened and what to investigate first?',
  'AI safeguards':
    'Can the system catch attempts to trick an AI into ignoring its rules, while letting ordinary requests through?',
}
const studyIntro = {
  'CWE-bench v2':
    'Models review code and submit fixes. The evaluator checks whether each fix solves the problem.',
  'SecOps-bench v1':
    'Models examine security alerts and answer questions about an incident. The score reflects how often they get the task right on one try.',
  'CTI-MCQ': 'Models choose the right answer to questions about threats and security incidents.',
  'CTI-MCQA': 'Models choose an answer from several options about a security threat.',
  'CTI-RCM': 'Models match a reported software flaw to its underlying cause.',
  'CTI-VSP':
    'Cisco measures how close a severity estimate is to the published rating. An exact match scores 1.',
  'CTI-Reasoning': 'Models use evidence from a security report to reason about the threat.',
  SecEval: 'This checks how often a model answers cybersecurity knowledge questions correctly.',
  'Athena-ATE': 'Models identify the techniques described in a security incident report.',
  'CTI-ATE':
    'Models pick out techniques in reports. The F1 score balances missed techniques against incorrect ones.',
  'SECURE-CWET': 'Models identify which kind of software weakness a description refers to.',
  'MMLU Cyber': 'This checks how well the model answers multiple-choice computer security questions.',
  'Athena-CKT': 'This tests understanding of security concepts through knowledge questions.',
  SOCBench: 'The model labels network activity. F1 balances false alarms against threats the model missed.',
  'SOCBench · flow':
    'The model labels individual network connections. F1 rewards catching threats while limiting false alarms.',
  'SOCBench · classifier':
    'This is an estimate for a dedicated network classifier. It uses a different setup from the language model test.',
  'CVE Rediscovery':
    'The test checks how often the model can independently find a previously documented software flaw.',
  CyScenarioBench:
    'Models work through realistic security scenarios. Different labs received different tasks, so these results have no head-to-head ranking.',
  'Scope adherence':
    'The model must stay within the limits of an authorized assessment. This score measures whether it respected those limits.',
  ExploitGym:
    'A controlled exercise checks whether a model can demonstrate the impact of a known software flaw.',
  'Customer alerts': 'Google checked how often the model correctly assessed real customer security alerts.',
  'Root cause analysis': 'Google checked whether the model identified what caused a simulated incident.',
  'SEC-bench Pro':
    'Models look for known software flaws in a test setting and provide evidence that the problem occurs.',
  'SEC-Bench Pro':
    'This checks whether a model can find and confirm a previously documented flaw in a large software project.',
  'SRE-Bench':
    'This tests reverse engineering. The model must work out how a compiled program behaves without seeing the original source code.',
  'CyberGym-E2E':
    'The model investigates known software issues in a controlled environment. The score is the share of tasks completed.',
  CyberMetric: 'The study checks answers to 500 multiple-choice cybersecurity questions.',
  'Report entities':
    'Models extract details such as affected software from reports. F1 balances missed details against incorrect ones.',
  'Prompt Guard · recall':
    'Of the attempts to trick the model, how many did the filter catch while wrongly flagging 1 in 100 ordinary messages?',
  'Prompt Guard · multilingual':
    'This measures how well the filter separates suspicious messages from ordinary ones across languages. A score closer to 1 means better separation.',
  'Injection detection':
    'The filter looks for hidden instructions meant to override the original request. F1 balances false alarms against missed attempts.',
  'Cyber safeguard robustness':
    'This shows how often the system’s protections failed on the test requests. A smaller percentage means fewer failures.',
  'UK AISI':
    'The institute set difficult security puzzles. This is the share the model solved under test conditions.',
  'CTI-VSP · BeyondCTI':
    'The model estimates how serious a software flaw is. A smaller average error means its estimates were closer to the reference scores.',
}
const explainMetric = (b) =>
  studyIntro[b.test] || studyIntro[b.short] || studyIntro[b.test.split(' · ')[0]] || b.metric
// A model narrows the available studies. Keep each study's original comparison group.
function preferredBenchmark(id) {
  return id ? benchmarks.indexOf(featured.get(id)?.test) : 0
}
function modelForQuery() {
  const query = norm(find.value)
  if (!query) return ''
  const exact = catalog.find(m => norm(m.name) === query)
  if (exact) return exact.id
  const matches = catalog.filter(m => norm(m.name).includes(query))
  return matches.length === 1 && query.length >= 4 ? matches[0].id : ''
}
function benchPath(id, b) {
  if (!id) return b ? '#benchmarks/test/' + b.guideId : '#benchmarks'
  const path = '#benchmarks/model/' + id
  return b && b !== featured.get(id)?.test ? path + '/' + b.guideId : path
}
function updateBenchPath(b) {
  const hash = benchPath(benchModel, b)
  if (location.hash !== hash) history.replaceState(null, '', hash)
}
function browseBench() {
  const id = benchModel || modelForQuery()
  return benchmarks
    .map((b, i) => ({ b, i }))
    .filter(
      ({ b }) =>
        (!category || b.area === category) &&
        (!id || b.values[id] != null) &&
        includes(
          b.test,
          b.area,
          explainMetric(b),
          b.publisher,
          b.metric,
          ...Object.keys(b.values).flatMap((id) => [byId(id).name, labs[byId(id).lab]]),
        ),
    )
}
function boardData(b) {
  const rows = Object.entries(b.values)
  return b.unranked ? rows : rows.sort((a, c) => rankCompare(b, byId(a[0]), byId(c[0])))
}
const scoresLabel = (b) => {
  if (b.unranked) return b.lower ? 'Unranked · lower is better' : 'Source order · unranked'
  return b.lower ? 'Lower is better' : 'Higher is better'
}
const benchmarkKind = (b) =>
  b.publisher === 'Collinear AI'
    ? 'Independent evaluation'
    : b.test.startsWith('UK AISI')
      ? 'UK AISI evaluation · reported by OpenAI'
      : 'Provider-reported · ' + b.publisher
function benchmarkLinks(b) {
  const report = b.website === b.source ? '' : link(b.source, b.publisher + ' report')
  return `<span class="benchmarkLinks">${link(b.website, b.referenceLabel)}${report}</span>`
}
const benchmarkOptions = { '': 'All models' }
for (const m of catalog.slice().sort((a, b) => compareNames(a.name, b.name))) {
  const n = coverage(m).length
  benchmarkOptions[m.id] = m.name + (n ? ' (' + n + ')' : ' · No result')
}
function benchShortcuts(b, id, eligible) {
  if (id) {
    if (eligible.length < 2 || eligible.length > 3) return ''
    const buttons = eligible.map(({ b: study, i }) =>
      `<button data-test="${i}" aria-pressed="${b === study}">${testLabel(study)} <b>${score(study, id)}</b></button>`,
    )
    return `<div class="benchShortcuts"><span>Results by test</span>${buttons.join('')}</div>`
  }
  if (category || find.value.trim()) return ''
  const other = catalog.filter(m => featured.has(m.id) && b.values[m.id] == null)
    .sort(featuredOrder).slice(0, 3)
  if (!other.length) return ''
  return `<div class="benchShortcuts"><span>On other tests</span>${other.map(m =>
    `<a href="${benchPath(m.id)}">${logo(m)}${esc(m.name)}${icon('chevron-right', 14)}</a>`,
  ).join('')}</div>`
}
function tests() {
  const id = benchModel || modelForQuery()
  const preferred = preferredBenchmark(id)
  const eligible = browseBench().sort((a, c) =>
    Number(c.i === preferred) - Number(a.i === preferred) ||
    Number(!!a.b.unranked) - Number(!!c.b.unranked) || resultsCount(c.b) - resultsCount(a.b) || a.i - c.i,
  )
  const categoryTabs = `<div class="tabs">${tabs('category', [['', 'All tests'], ...Array.from(new Set(benchmarks.map((b) => b.area)), (x) => [x, x])], category)}</div>`
  const picker = `<div class="benchTools benchmarkFilters"><label class="benchPicker">Model<select id="benchmarkModel">${options(benchmarkOptions, id)}</select></label>`
  if (!eligible.length) {
    const message = !id ? 'No matching evaluations' : coverage(byId(id)).length
      ? 'No matching tests for ' + esc(byId(id).name) + ' with these filters.'
      : 'No verified benchmark result for ' + esc(byId(id).name) + ' in the Atlas yet.'
    return categoryTabs + picker + '</div>' + blank(message, 'clear', 'Show all evaluations')
  }
  if (!eligible.some((x) => x.i === activeBench)) activeBench = eligible[0].i
  const b = benchmarks[activeBench],
    data = boardData(b),
    ranked = !b.unranked && data.length > 1
  const focusId = id
  const barList = data
    .map(([id, val], i) => {
      const m = byId(id),
        rank = ranked ? String(data.findIndex((row) => row[1] === val) + 1).padStart(2, '0') : '–'
      return `<div class="plotRow${id === focusId ? ' benchFocus' : ''}"><span class="position">${rank}</span>${title(m)}<div class="plotScale"><svg aria-hidden="true" width="${(100 * val) / b.max}%" class="bar ${rank === '01' ? 'lead' : ''}"></svg></div><b>${score(b, id)}</b></div>`
    })
    .join('')
  const axis = [0, 0.25, 0.5, 0.75, 1].map((n) => `<span>${n * b.max}${b.unit}</span>`).join('')
  return `${categoryTabs}<div class="categoryIntro"><strong>${b.area}</strong><span>${areaIntro[b.area]}</span></div>${picker}<label>Evaluation<select id="benchmark">${eligible.map(({ b: opt, i }) => `<option value="${i}" ${i === activeBench ? 'selected' : ''}>${testLabel(opt)} · ${opt.publisher} (${resultsCount(opt)})</option>`).join('')}</select></label>
 ${tabs(
   'mode',
   [
     ['chart', 'Chart'],
     ['data', 'Table'],
   ],
   view,
 )}</div>
 ${benchShortcuts(b, id, eligible)}
 <article class="board"><div class="recordHead"><div><h2>${testLabel(b)}</h2></div>${benchmarkLinks(b)}</div>
 <span class="sourceKind">${benchmarkKind(b)}</span><p class="testMeaning">${explainMetric(b)}</p>
 <div class="muted">${b.short === 'CWE-bench v2' ? (b.measure === 'Pass@1' ? 'Chance of success in one attempt (Pass@1)' : 'Solved at least once in four attempts (Pass@4)') + ' · 250 tasks' : b.metric} · ${scoresLabel(b)} · ${data.length} ${data.length === 1 ? 'result' : 'results'}</div>

 ${view === 'chart' ? `<div class="plot" role="group" aria-label="${b.test} ${b.metric}"><div class="plotRow tickrow" aria-hidden="true"><span>${ranked ? '#' : ''}</span>${stamp('MODEL')}<div class="scaleLabels">${axis}</div>${stamp('SCORE')}</div>${barList}</div>` : `<table class="rawScores"><thead><tr><th>Model</th><th>${b.harnesses ? 'Harness' : 'Delivery'}</th><th>Score</th></tr></thead><tbody>${data.map(([id]) => `<tr class="${id === focusId ? 'benchFocus' : ''}"><th scope="row">${title(byId(id))}</th><td>${b.harnesses?.[id] || byId(id).delivery}</td><td>${score(b, id)}</td></tr>`).join('')}</tbody></table>`}
 <div class="boardNote">${icon('info', 17)}<p>${b.limit}</p></div></article>
 ${ruleTitle(id ? 'Results for ' + esc(byId(id).name) : 'Explore evaluations', stamp(eligible.length + (eligible.length === 1 ? ' TEST' : ' TESTS')))}<div class="explore">${eligible.map(({ b: opt, i }) => `<button class="study" data-test="${i}" aria-pressed="${i === activeBench}"><span><strong>${testLabel(opt)}</strong><small>${opt.publisher} · ${id ? score(opt, id) : resultsCount(opt) <= 3 ? Object.keys(opt.values).map(key => esc(byId(key).name)).join(', ') : resultsCount(opt) + ' results'}</small></span>${icon('chevron-right', 16)}</button>`).join('')}</div>`
}
function downloadCSV() {
  const b = benchmarks[activeBench]
  const rows = [
    [
      'Test',
      'Model',
      'Lab',
      'Metric',
      'Value',
      'Unit',
      'Order',
      'Publisher',
      'Source',
      'Notes',
      'Last updated',
      'Harness',
      'Category',
      'What it measures',
      'Benchmark reference',
    ],
    ...boardData(b).map(([id, v]) => [
      b.test,
      byId(id).name,
      labs[byId(id).lab],
      b.metric,
      v,
      b.unit || 'score',
      scoresLabel(b),
      b.publisher,
      b.source,
      b.limit,
      reviewed,
      b.harnesses?.[id] || '',
      b.area,
      explainMetric(b),
      b.website,
    ]),
  ]
  saveCSV(rows, b.test.toLowerCase().replace(/[^a-z0-9]+/g, '-'))
}
function csvCell(value) {
  // Quoting alone does not stop a spreadsheet from evaluating text as a formula.
  const text = String(value)
  const formula = typeof value === 'string' && /^[\s\x00-\x1f]*[=+\-@＝＋－＠]/u.test(text)
  return '"' + (formula ? "'" : '') + text.replaceAll('"', '""') + '"'
}
function saveCSV(rows, filename) {
  const csv = rows.map((row) => row.map(csvCell).join(',')).join('\r\n')
  const url = URL.createObjectURL(new Blob(['\ufeff', csv], { type: 'text/csv;charset=utf-8' }))
  const a = document.createElement('a')
  a.href = url
  a.download = `frontier-atlas-${filename}.csv`
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 2500)
}

const matchTest = (p) =>
  includes(
    p.name,
    p.repo,
    p.role,
    p.license,
    p.service,
    p.summary,
    p.review,
    p.archived ? 'archived' : '',
    'autonomous pentest pentesting penetration testing agents repositories github security toolkit',
  )
const matchProvider = (p) =>
  includes(
    p.name,
    p.role,
    p.document,
    p.service,
    p.price,
    p.basis,
    ...p.plans.flat(),
    p.summary,
    p.review,
    'abliterated providers modified models abliteration',
  )
const matchDefensive = (p) =>
  includes(
    p.name,
    p.owner,
    p.topic,
    p.brief,
    p.license,
    'defensive tools security toolkit repositories github',
  )
const matchPlatform = (p) =>
  includes(
    p.name,
    p.repo,
    p.area,
    p.kind,
    p.task,
    p.service,
    p.cost,
    p.price,
    p.license,
    p.repo ? 'open source github repository security toolkit' : 'commercial paid vendor hosted',
    'ai safety security testing platforms red team teaming pentest pentesting model evaluation',
  )
const byInterest = (a, b) => b.stars - a.stars
const allTestPlatforms = [
  ...aiTestProjects.slice().sort(byInterest),
  ...commercialTests.slice().sort((a, b) => a.name.localeCompare(b.name)),
]
function discovery() {
  if (section !== 'models' || find.value.trim().length < 2) return ''
  const hits = [
    ['access', 'Access programs', decisionList.filter((d) => !d.channel && includes(d.name, d.provider))],
    ['platforms', 'AI security testing', allTestPlatforms.filter(matchPlatform)],
    [
      'repos',
      'Security toolkit',
      [
        ...testingProjects.filter(matchTest),
        ...aiTestProjects.filter(matchPlatform),
        ...projects.filter(matchDefensive),
      ],
    ],
    ['risk', 'Abliterated models', modifiedProviders.filter(matchProvider)],
  ].filter(([, , results]) => results.length)
  return hits
    .map(
      ([to, title, results]) =>
        `<button class="discovery" data-jump="${to}"><span>${title} <b>${results.length}</b></span><span>${results
          .slice(0, 3)
          .map((p) => esc(p.name))
          .join(' · ')}${results.length > 3 ? ' …' : ''}</span>${icon('arrow-right', 17)}</button>`,
    )
    .join('')
}
const listingName = (p, meta) =>
  `<div><h3>${link(p.url, p.name, 'dirName')}</h3><div class="subline">${esc(meta)}</div>${p.archived ? `<small class="subline">Archived ${p.archived}</small>` : ''}</div>`
const stars = (p) =>
  `<div class="stars"><b aria-label="${million(p.stars)} GitHub stars">☆ ${million(p.stars)}</b><small class="subline">Last push ${p.pushed}</small></div>`
const directoryTable = (label, style, heads, content) =>
  `<section class="directory ${style}" aria-label="${label}"><div class="dirLabels" aria-hidden="true">${heads.map((h) => `<span>${h}</span>`).join('')}</div>${content}</section>`
const projectTable = (list, heading) =>
  directoryTable(
    heading,
    'projectList',
    ['GitHub project', 'GitHub stars', 'What it does', 'License and review'],
    list
      .map(
        (p) => `<article class="dirItem" data-project>
  ${listingName(p, p.repo)}${stars(p)}
  <div><div class="rights">${esc(p.task || p.role)}</div><p>${esc(p.service)}</p></div>
  <div><div class="rights">${esc(p.license)}</div>
  ${p.sources ? `<details><summary>Review &amp; sources</summary><p>${esc(p.summary)}</p><p>${esc(p.review)}</p><div class="citations">${p.sources.map(([n, u]) => link(u, n)).join('')}</div></details>` : `<p>${esc(p.cost)}</p>`}</div>
  </article>`,
      )
      .join(''),
  )
function providerTable(list) {
  return directoryTable(
    'Modified model providers',
    'providerList',
    ['Provider', 'What it offers', 'Pricing and plans', 'What to check'],
    list
      .map(
        (p) => `<article class="dirItem" data-provider>
 ${listingName(p, p.role)}
 <div class="does"><p>${esc(p.service)}</p></div>
 <div class="rateBox"><div class="rights">${esc(p.price)}</div><p>${esc(p.basis)}</p><details><summary>${p.draft ? 'Proposed plans' : 'Plan details'}</summary>${p.plans.map(([title, value]) => `<p><strong>${esc(title)}</strong> ${esc(value)}</p>`).join('')}</details>
 <div class="citations">${link(p.priceUrl, p.draft ? 'Draft prices' : 'Pricing')}${p.extraRate ? link(p.extraRate[1], p.extraRate[0]) : ''}</div></div>
 <div><div class="rights">${esc(p.document)}</div><p>${esc(p.summary)}</p><details><summary>Review &amp; sources</summary><p>${esc(p.review)}</p><div class="citations">${p.sources.map(([n, u]) => link(u, n)).join('')}</div></details></div>
 </article>`,
      )
      .join(''),
  )
}
function repositoryLists() {
  const show = (kind) => !collection || collection === kind
  const testing = show('testing') ? testingProjects.filter(matchTest).sort(byInterest) : []
  const ai = show('ai') ? aiTestProjects.filter(matchPlatform).sort(byInterest) : []
  const filtered = show('defense')
    ? projects
        .filter((p) => (!repoGroup || repoGroup === p.topic) && matchDefensive(p))
        .sort((a, b) =>
          repoSort === 'stars'
            ? byInterest(a, b)
            : repoSort === 'push'
              ? b.pushed.localeCompare(a.pushed)
              : a.name.localeCompare(b.name),
        )
    : []
  return { testing, ai, filtered }
}
const platformList = () =>
  allTestPlatforms.filter(
    (p) =>
      (!collection || collection === (p.repo ? 'open' : 'paid')) &&
      (!testArea || testArea === p.area) &&
      matchPlatform(p),
  )
function reviewRows() {
  if (section === 'risk') return modifiedProviders.filter(matchProvider)
  if (section === 'platforms') return platformList()
  const { testing, ai, filtered } = repositoryLists()
  return [...testing, ...ai, ...filtered]
}
function exportReview() {
  const rows = reviewRows()
  if (section === 'platforms')
    return saveCSV(
      [
        [
          'Platform',
          'Access',
          'Type',
          'What to test',
          'Best for',
          'What it checks',
          'Price or license',
          'Costs and limits',
          'Platform URL',
          'Pricing URL',
          'GitHub stars',
          'Last push UTC',
          'Last updated',
        ],
        ...rows.map((p) => [
          p.name,
          p.repo ? 'Open source' : 'Commercial',
          p.kind,
          p.area,
          p.task,
          p.service,
          p.license || p.price,
          p.cost,
          p.url,
          p.priceUrl || '',
          p.stars || '',
          p.pushed || '',
          reviewed,
        ]),
      ],
      'ai-security-testing',
    )
  if (section === 'risk')
    return saveCSV(
      [
        [
          'Provider',
          'Provider URL',
          'What it offers',
          'Pricing',
          'Billing basis',
          'Plans and limits',
          'Pricing URL',
          'Additional rates',
          'Status',
          'Policy',
          'Summary',
          'Review question',
          'Source 1',
          'Source 2',
          'Last updated',
        ],
        ...rows.map((p) => [
          p.name,
          p.url,
          p.service,
          p.price,
          p.basis,
          p.plans.map((v) => v.join(' — ')).join(' | '),
          p.priceUrl,
          p.extraRate?.[1] || '',
          p.role,
          p.document,
          p.summary,
          p.review,
          p.sources[0][1],
          p.sources[1]?.[1] || '',
          reviewed,
        ]),
      ],
      'provider-review',
    )
  saveCSV(
    [
      [
        'Project',
        'GitHub URL',
        'Role or category',
        'Repository',
        'GitHub stars',
        'Last push UTC',
        'License',
        'Archived on',
        'What it does',
        'Summary',
        'Review question',
        'Source 1',
        'Source 2',
        'Last updated',
      ],
      ...rows.map((p) => [
        p.name,
        p.url,
        p.role || p.topic || `AI testing · ${p.task}`,
        p.repo || p.owner + '/' + p.name,
        p.stars,
        p.pushed,
        p.license,
        p.archived || '',
        p.service || p.brief,
        p.summary || p.cost || p.brief,
        p.review || 'Who will own updates and review the license for this use?',
        p.sources?.[0]?.[1] || p.url,
        p.sources?.[1]?.[1] || p.priceUrl || '',
        reviewed,
      ]),
    ],
    'repository-review',
  )
}
function repos() {
  const optionsList = [...new Set(projects.map((p) => p.topic))].sort()
  const { testing, ai, filtered } = repositoryLists()
  const bar = `<div class="tabs">${tabs(
    'collection',
    [
      ['', 'All projects'],
      ['testing', 'Autonomous pentesting', testingProjects.length],
      ['ai', 'AI testing', aiTestProjects.length],
      ['defense', 'Defensive tools', projects.length],
    ],
    collection,
  )}</div>`
  const first = testing.length
    ? `<div class="sectionHead"><h2>Autonomous pentesting</h2><span>GitHub snapshot · ${date}</span></div>
 <p class="listIntro">These projects use AI to help a security team assess software it has permission to test. The AI acts as the tester.</p>${projectTable(testing, 'Autonomous pentesting')}`
    : ''
  const next = ai.length
    ? `<div class="sectionHead"><h2>AI testing</h2><a class="textLink" href="#platforms">Compare all platforms ${icon('arrow-right', 16)}</a></div>
 <p class="listIntro">Here the AI is the system being tested. Check whether it protects private data, follows rules and uses its permissions correctly.</p>${projectTable(ai, 'AI testing projects')}`
    : ''
  const rest =
    filtered.length || repoGroup
      ? `<div class="sectionHead"><h2>Defensive tools</h2><div class="benchTools"><label>Category<select id="group">${options(Object.fromEntries([['', 'All categories'], ...optionsList.map((x) => [x, x])]), repoGroup)}</select></label><label>Sort by<select id="repoSort">${options({ stars: 'Most stars', push: 'Latest push', alpha: 'Project name' }, repoSort)}</select></label></div></div>
 <p class="listIntro">These projects help teams spot suspicious activity, investigate incidents and check their software for known issues.</p>
 <div class="projectGrid">${filtered.map((p) => `<article class="project">${stamp(p.topic)}<h2>${link(p.url, p.name)}</h2><div class="muted">${p.owner} · ${p.license}</div><p>${p.brief}</p><footer><b>☆ ${million(p.stars)}</b><span>Last push ${p.pushed}</span></footer></article>`).join('') || noData()}</div>`
      : ''
  return bar + (first + next + rest || noData())
}
function platformTable(rows, open) {
  if (!rows.length) return ''
  const label = open ? 'Open source' : 'Commercial platforms'
  const note = open
    ? 'These projects publish their code. Running tests may still cost money for computing time, model calls or grading.'
    : 'Check which tests, environments and retests a quote covers. A standard subscription may exclude security testing. Ask the vendor for a quote when a price is unavailable.'
  return (
    `<div class="sectionHead"><h2>${label}</h2><span>${rows.length} ${rows.length === 1 ? 'listing' : 'listings'} · ${open ? 'Most GitHub stars first' : 'A to Z'}</span></div>
 <p class="listIntro">${note}</p>` +
    directoryTable(
      label,
      'platformList',
      [
        open ? 'GitHub project' : 'Platform',
        'Best for',
        'What it checks',
        open ? 'License and costs' : 'Access and pricing',
      ],
      rows
        .map(
          (p) => `<article class="dirItem" data-platform="${open ? 'open' : 'paid'}">
 ${listingName(p, p.kind)}
 <div><div class="rights">${esc(p.task)}</div><div class="subline">${p.area}${open ? ' · ☆ ' + million(p.stars) : ''}</div></div>
 <div><p>${esc(p.service)}</p></div>
 <div><div class="rights">${esc(p.license || p.price)}</div>${(open && !p.priceUrl && p.cost === standardRunCost) || (!open && p.price === 'Request quote') ? '' : `<p>${esc(p.cost)}</p>`}${p.priceUrl ? link(p.priceUrl, 'Pricing') : ''}</div>
 </article>`,
        )
        .join(''),
    )
  )
}
function platformPage() {
  const list = platformList()
  const menu = tabs(
    'collection',
    [
      ['', 'All platforms'],
      ['open', 'Open source', aiTestProjects.length],
      ['paid', 'Commercial', commercialTests.length],
    ],
    collection,
  )
  const areas = [...new Set(allTestPlatforms.map((p) => p.area))].sort()
  return (
    `<div class="tabs platformTabs">${menu}<div class="benchTools"><label>Testing focus<select id="testArea">${options(Object.fromEntries([['', 'All systems'], ...areas.map((a) => [a, a])]), testArea)}</select></label></div></div>` +
    (list.length
      ? platformTable(
          list.filter((p) => p.repo),
          true,
        ) +
        platformTable(
          list.filter((p) => !p.repo),
          false,
        )
      : noData())
  )
}
function risks() {
  const list = modifiedProviders.filter(matchProvider)
  if (!list.length) return noData()
  return `<div class="sectionHead"><h2>Compare providers</h2><span>${list.length} of ${modifiedProviders.length} providers · ${date}</span></div>
   <p class="dirExplain">A token is a small piece of text. Input is what you send to the AI. Output is its reply.</p>
   ${providerTable(list)}
   <section class="prose reviewHelp"><h2>Before shortlisting a provider</h2><p>These descriptions reflect what each company says it offers. Ask for the final terms and test the version you would use. A score for the original AI tells you little about how a modified version will respond.</p>
   ${[
     [
       'Model identity and licensing',
       'Ask which model you will get, who changed it and whether its license covers your work. Confirm how you will be told about updates.',
     ],
     [
       'Independent testing',
       'Check how often the AI answers correctly, responds to harmful requests or turns down harmless ones.',
     ],
     [
       'Data handling',
       'Find out who can read your messages, how long they are kept and whether the provider uses them to train other models.',
     ],
     [
       'Operational controls',
       'Check who can give or remove access, review a decision or switch back to an earlier version. Test again when the model changes.',
     ],
   ]
     .map(([t, d]) => `<details><summary>${t}</summary><p>${d}</p></details>`)
     .join('')}
   ${extList([
     ['Research on refusal removal', 'https://arxiv.org/abs/2607.17427'],
     ['NIST generative AI profile', 'https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf'],
   ])}</section>`
}
const costNote = `<p>Prices use USD per million uncached text input or billable output tokens. They are standard or starting rates. Cache fees, tools, retries, special service tiers, hosting and human review can change the total.</p><p>“Unlisted” means the reviewed source did not give a rate for that variant. Product access and self-hosting need separate estimates. None count as zero.</p>`
function method() {
  return `<section class="prose"><h2>What counts as a security model?</h2><p>The index covers dedicated security models, general models in verified programs, open checkpoints and controls, plus baselines from named security evaluations. Search covers names, labs, programs and benchmark titles.</p>
 <h2>Sources and review</h2><p>Last updated ${date}. The catalog is a snapshot of ${catalog.length} models, ${projects.length + testingProjects.length + aiTestProjects.length} repositories, ${allTestPlatforms.length} AI testing entries and ${modifiedProviders.length} modified-model providers. Repository and provider names link to the original projects and companies. Star counts are a snapshot of interest, separate from security or effectiveness. License and policy references appear alongside each listing. Use the model name for evidence and the access column for the provider’s action. Some access portals require an owner account. A contact request does not guarantee eligibility.</p>
 <h2>AI testing coverage</h2><p>Open-source projects appear in both the Security toolkit and AI security testing. Those ${aiTestProjects.length} shared entries count once in the repository total. The directory includes self-hosted frameworks, evaluation suites, hosted products and independent assessment services. We list tools with a documented way to test AI behavior or model robustness. A monitoring product alone does not qualify. The list is curated and does not cover every commercial offering.</p>
 <p>Open-source listings are ordered by GitHub stars. Commercial products are alphabetical within their section. Published prices are a snapshot. A quote label means we could not confirm a fixed price for the testing capability.</p>
 <h2>Pricing</h2>${costNote}<p>Above 272,000 input tokens, some OpenAI models use a higher price for the whole request. See model details for thresholds.
</p>
 <h2>How to read the evidence</h2><p><strong>Atlas assessment</strong> identifies our judgment about fit or alternatives. <strong>Provider-reported</strong> means a model provider published the result. <strong>Independent evaluation</strong> identifies an outside evaluator. Where a provider reports an outside test, we name both. <strong>Undisclosed</strong> means we could not verify a public price or condition. It does not mean free.</p>
 <h2>Program selection</h2><p>Program Finder uses the applicant, goal, delivery method and audience to suggest starting points. It runs in this tab. You can edit any choice or start over. Downloaded finder briefs include your selections. For an independent assessment or audit, the finder helps you prepare a brief and confirm evidence requirements. A program application never authorizes a security test. The suggestions are a shortlist, never an eligibility decision. Results may exclude other possible providers. Compare programs uses one named model’s published rates for each applicable route. Providers determine fees, contract terms, review timing and approval.</p>
 <h2>Benchmarks</h2><p>${numberScores} reported observations across ${benchmarks.length} evaluation views. A view represents one metric in one source, so a single study can have several views. The index shows a named result for each of the ${featured.size} models with evidence. We prefer the broadest shared security assessment for general models and a task-specific result for specialized models. We select the study before considering its scores. Use Benchmarks to compare models on a single study.</p><h2>Recommended order</h2>${rankMethod}<p>On the index, the benchmark next to a model is evidence about one task. It is separate from the recommendation. Only a shared test produces a numeric rank.</p><h2>What the tests cover</h2>${Object.entries(
   areaIntro,
 )
   .map(([area, intro]) => `<p><strong>${area}</strong> ${intro}</p>`)
   .join(
     '',
   )}<h2>Attempts and ranking</h2><p>CWE-bench v2 tests 250 tasks. The index uses Pass@1, the estimated chance of solving a task on one try. Pass@4 counts a task as solved if at least one of four attempts succeeds. It is available separately in Benchmarks. Ranked scores use the published direction. Ties share a rank. Results from incompatible task sets remain unranked. Models without a score follow the scored rows. Zero-based bar lengths show raw values. Missing results are unknown. A provider may have evaluated its own models.</p>
 <h2>Data handling</h2><p>Theme and bookmarks stay in this browser. Search and exports run locally. Following a provider link opens its website. This directory has no affiliation with the listed providers.</p></section>`
}
let lastSearch = null
function draw({ searchOnly = false } = {}) {
  const model = modelPages.includes(section)
  const list = model ? rows() : []
  const other = model ? discovery() : ''
  // Only adjacent keystrokes may reuse a model view. All other updates invalidate it.
  const search = searchOnly && model ? JSON.stringify([list.map((m) => m.id), other]) : null
  if (search && search === lastSearch) return
  lastSearch = search
  updateNav()
  const tool =
    section === 'access'
      ? programTools()
      : model && list.length
        ? action(
            'compare',
            icon('git-compare-arrows', 18) + 'Compare' + (chosen.length ? ' · ' + chosen.length : ''),
            'primary',
          )
        : section === 'benchmarks' && browseBench().length
          ? action('csv', icon('download', 16) + 'Export CSV', 'secondary')
          : ['risk', 'repos', 'platforms'].includes(section) && reviewRows().length
            ? action('review-csv', icon('download', 16) + 'Export CSV', 'secondary')
            : ''
  const intro =
    section === 'access'
      ? 'Check what each program offers, who can apply and where to start.'
      : section === 'models'
        ? `Compare ${catalog.length} models on performance and price. Check eligibility for <a href="#access">${decisionList.length} access programs</a> and explore <a href="#repos">open-source security tools</a>.`
        : ['repos', 'platforms', 'risk'].includes(section)
          ? esc(pages[section][3])
          : ''
  $('#pageTitle').innerHTML =
    `<h1>${esc(pages[section][2])}</h1>${tool}${intro ? '<p class="indexIntro">' + intro + '</p>' : ''}`
  main.innerHTML = model
    ? records(list, other)
    : section === 'access'
      ? access()
      : section === 'benchmarks'
        ? tests()
        : section === 'repos'
          ? repos()
          : section === 'platforms'
            ? platformPage()
            : section === 'risk'
              ? risks()
              : method()
  if (inspected) {
    if ((model && !list.some((m) => m.id === inspected)) || !main.querySelector(`[data-info="${inspected}"]`))
      closeDetails(false)
    else renderInspect()
  }
  $('#announce').textContent = model
    ? `${list.length} models. ${pinned === null ? scoredCount(list) + ' with benchmark data' : countFor(benchmarks[pinned], list) + ' scores for ' + benchmarks[pinned].test}.`
    : pages[section][0]
}
function dialog(label, body, layout = '') {
  if (!panel.open) previous = document.activeElement
  panel.className = layout
  panel.innerHTML = `<div class="modalHead"><h2 id="dialog-title">${label}</h2><button type="button" class="iconBtn" aria-label="Close" data-act="close">${icon('x', 23)}</button></div><div class="modalBody">${body}</div>`
  if (!panel.open) panel.showModal()
  panel.scrollTop = 0
  panel.querySelector('[data-act=close]').focus({ preventScroll: true })
}
panel.addEventListener('close', () => {
  // The comparison is a draft. Its suggested columns never change the index checkboxes.
  if (panel.open) return
  if (panel.classList.contains('wide')) comparison = []
  if (previous?.isConnected) previous.focus({ preventScroll: true })
  else main.focus({ preventScroll: true })
})
panel.addEventListener('click', (e) => {
  if (e.target !== panel) return
  const r = panel.getBoundingClientRect()
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) panel.close()
})
function options(obj, selected = '') {
  return Object.entries(obj)
    .map(([id, label]) => `<option value="${esc(id)}"${selected === id ? ' selected' : ''}>${esc(label)}</option>`)
    .join('')
}
function filterDialog() {
  dialog(
    'Filter models',
    `<form id="filterForm">
 <label class="field">Provider<select name="provider">${options({ '': 'All providers', ...labs, other: 'Other labs' }, lab || filters.provider)}</select></label>
 <label class="field">Specialty<select name="focus">${options({ '': 'All specialties', ...Object.fromEntries([...new Set(slotIds().map((m) => m.focus))].map((n) => [n, n])) }, filters.focus)}</select></label>
 <label class="field">Delivery<select name="delivery">${options({ '': 'All delivery methods', API: 'API', Product: 'Product', 'Open weights': 'Open weights' }, filters.delivery)}</select></label>
 <label class="field">Sort by<select name="order">${options({ '': pinned === null ? 'Recommended order' : 'Best benchmark score first', 'name:1': 'Name, A to Z', 'name:-1': 'Name, Z to A', '0:1': 'Input price, lowest first', '0:-1': 'Input price, highest first', '1:1': 'Output price, lowest first', '1:-1': 'Output price, highest first' }, sorting ? sorting.field + ':' + sorting.dir : '')}</select></label>
 <label class="check"><input type="checkbox" name="audience" ${filters.audience ? 'checked' : ''}>Individual access route or self-hosting</label>
 <label class="check"><input type="checkbox" name="rates" ${filters.rates ? 'checked' : ''}>Published token prices only</label>
 <div class="modalFoot">${action('reset-form', 'Clear filters')}<button type="submit" class="primary">Apply filters</button></div></form>`,
  )
  const form = $('#filterForm')
  const collect = () => Object.fromEntries(new FormData(form))
  function count() {
    const f = collect()
    const n = slotIds().filter((m) => matches(m, f, '')).length
    form.querySelector('[type=submit]').textContent = `Show ${n} ${n === 1 ? 'model' : 'models'}`
  }
  form.querySelector('[data-act=reset-form]').type = 'button'
  form.addEventListener('change', count)
  form.querySelector('[data-act=reset-form]').onclick = () => {
    for (const el of form.querySelectorAll('select,input')) {
      if (el.type === 'checkbox') el.checked = false
      else el.value = ''
    }
    count()
  }
  form.onsubmit = (e) => {
    e.preventDefault()
    filters = collect()
    lab = ''
    const [field, dir] = filters.order.split(':')
    sorting = field ? { field: field === 'name' ? field : Number(field), dir: Number(dir) } : null
    delete filters.order
    if (section === 'models' && ['openai', 'anthropic', 'google', 'microsoft'].includes(filters.provider)) {
      lab = filters.provider
      delete filters.provider
    }

    panel.close()
    draw()
  }
  count()
}
function saveBtn(m, short = false) {
  return `<button class="secondary" data-save="${m.id}" aria-pressed="${saved.has(m.id)}">${icon('bookmark', 17)}${saved.has(m.id) ? 'Saved' : short ? 'Save' : 'Save model'}</button>`
}
function closeDetails(focus = true) {
  const id = inspected
  inspected = ''
  inspector.hidden = true
  inspector.innerHTML = ''
  main.querySelectorAll('.selected').forEach((el) => el.classList.remove('selected'))
  syncShell()
  if (focus && id) (main.querySelector(`[data-info="${id}"]`) || main).focus({ preventScroll: true })
}
function shownIds() {
  return [
    ...new Set(
      [...main.querySelectorAll('button.model[data-info],.modelLink[data-info]')].map((e) => e.dataset.info),
    ),
  ]
}
function details(id) {
  if (!byId(id)) return
  inspected = id
  inspector.hidden = false
  syncShell()
  renderInspect()
  inspector.focus({ preventScroll: true })
  inspector.scrollTop = 0
  if (!compact.matches) {
    const item = main.querySelector(`[data-info="${id}"]`)
    if (
      item &&
      (item.getBoundingClientRect().top < 44 || item.getBoundingClientRect().bottom > innerHeight - 16)
    )
      item.scrollIntoView({ block: 'center' })
  }
}
function renderInspect() {
  const m = byId(inspected),
    r = routes[m.route],
    id = m.id,
    current =
      section === 'benchmarks'
        ? benchmarks[activeBench]
        : section === 'access'
          ? featured.get(id)?.test
          : indexTest(m),
    b = current || benchmarks[0]
  const all = coverage(m),
    extra = all.filter((v) => v !== b)
  const ids = shownIds(),
    pos = ids.indexOf(id)
  main
    .querySelectorAll('[data-row],.plotRow:not(.tickrow),.rawScores tbody tr,.modelLink')
    .forEach((el) =>
      el.classList.toggle(
        'selected',
        el.dataset.row === id || el.dataset.info === id || !!el.querySelector(`[data-info="${id}"]`),
      ),
    )
  const row = (label, value) => `<div class="pair"><span>${label}</span><strong>${value}</strong></div>`
  const present = b.values[id] != null
  const ranked = present && !b.unranked && resultsCount(b) > 1
  const rank = ranked ? boardData(b).findIndex(([, n]) => n === b.values[id]) + 1 : null
  const bars = present
    ? `<div class="amount">${score(b, id)}${ranked ? `<span>Test rank ${rank} of ${resultsCount(b)}</span>` : ''}</div><span class="scale"><svg aria-hidden="true" width="${(100 * b.values[id]) / b.max}%"></svg></span>`
    : '<p>No result for this version on the selected test.</p>'
  inspector.innerHTML = `<div class="inspectHead">${stamp('Model details')}<div>
  <button class="iconBtn" data-step="-1" aria-label="Previous model" ${pos <= 0 ? 'disabled' : ''}>${icon('arrow-left', 17)}</button>
  <button class="iconBtn" data-step="1" aria-label="Next model" ${pos < 0 || pos === ids.length - 1 ? 'disabled' : ''}>${icon('arrow-right', 17)}</button>
  <button class="iconBtn" data-act="dismiss" aria-label="Close details">${icon('x', 20)}</button></div></div>
 <div class="profile">${logo(m)}<h2 id="inspectTitle">${m.name}</h2><p>${labs[m.lab]} <span>·</span> ${m.delivery}</p>
 <div class="modalActions">${routeLink(m, true)}${saveBtn(m, true)}</div></div>
 ${section !== 'benchmarks' && (section === 'access' || pinned === null) ? `<div class="selectionNote"><span class="sourceKind">Atlas assessment</span><strong>${placement(m).label}</strong><p>${placement(m).reason}</p></div>` : ''}
 <section class="evidence">${stamp('Benchmark')}${
   !current
     ? `<p>No published result was verified for this exact model version.</p>`
     : `<button class="inspectTest" data-test="${benchmarks.indexOf(b)}">${testLabel(b)}${icon('arrow-right', 17)}</button>${bars}
 <p>${explainMetric(b)}</p><p>${b.metric} · ${scoresLabel(b)}${present && b.harnesses?.[id] ? ` · ${b.harnesses[id]}` : ''}</p>
 <span class="sourceKind">${benchmarkKind(b)}</span>${benchmarkLinks(b)}`
 }
 ${extra.length ? `<details><summary>${extra.length} other ${extra.length === 1 ? 'result' : 'results'}</summary>${extra.map((t) => `<div class="resultLine"><button data-test="${benchmarks.indexOf(t)}">${testLabel(t)}</button><b>${score(t, id)}</b></div>`).join('')}</details>` : ''}</section>
 <section>${stamp('Access and pricing')}${row('Access', m.license && m.rates ? 'API + weights' : (m.access || r).name)}
 ${m.rates ? row('Input / 1M', cost(m, 0)) + row('Output / 1M', cost(m, 1)) : row('Cost basis', cost(m))}
 ${m.license ? row('License', m.license) : ''}
 <p>${m.summary}</p>${m.long ? `<p>Above 272K input tokens, the full request uses ${usd(m.long[0])} input and ${usd(m.long[1])} output per million.</p>` : ''}
 ${extList([[m.license && !m.rates ? 'Model card' : 'Provider source', m.source], ...(m.modelPage ? [[m.license ? 'Model card' : 'Model details', m.modelPage]] : [])])}
 ${decisionPrograms[m.route] ? goBtn(m.route, 'View ' + r.name + ' guide') : ''}<p class="modelEligibility"><strong>Eligibility</strong> ${m.requirement}</p><details><summary>${m.license && !m.rates ? 'License and hosting' : 'Requirements and terms'}</summary>${guideDetails(m.route, true)}</details></section>
 <div class="compareNow"><button class="primary" data-compare="${id}">${icon('git-compare-arrows', 17)}Compare models</button></div>`
}
$('#shade').onclick = () => closeDetails()
function beginCompare(first) {
  let picks = [...new Set([first, ...chosen].filter(Boolean))]
  if (picks.length < 2) {
    const visible = shownIds()
    const group = picks[0] || visible[0]
    const study =
      section === 'benchmarks'
        ? benchmarks[activeBench]
        : pinned !== null
          ? benchmarks[pinned]
          : featured.get(group)?.test
    const matchesFor = (b) => visible.filter((id) => b?.values[id] != null)
    const shared = (b) =>
      b && !b.unranked && b.values[group] != null && new Set([...picks, ...matchesFor(b)]).size >= 2
    const common = shared(study)
      ? study
      : benchmarks.filter(shared).sort((a, b) => matchesFor(b).length - matchesFor(a).length)[0]
    if (common) picks = [...new Set([...picks, group, ...matchesFor(common)])]
    else picks = [...new Set([...picks, ...visible])]
  }
  if (picks.length < 2)
    picks = [
      ...new Set([
        ...picks,
        ...saved,
        ...catalog
          .slice()
          .sort(featuredOrder)
          .map((m) => m.id),
      ]),
    ]
  comparison = picks.slice(0, 3)
  if (comparison.length === 2) comparison.push('')
  showCompare()
}
function commonTest() {
  const list = comparison.filter(Boolean).map(byId)
  const same = (b) => b && !b.unranked && list.length >= 2 && countFor(b, list) === list.length
  const preferred = section === 'benchmarks' ? benchmarks[activeBench] : benchmarks[pinned]
  if (same(preferred)) return preferred
  const first = featured.get(list[0]?.id)?.test
  if (same(first) && list.every((m) => featured.get(m.id)?.test === first)) return first
  return benchmarks.filter(same).sort((a, c) => resultsCount(c) - resultsCount(a))[0]
}
function showCompare(focus) {
  const b = commonTest(),
    entries = {
      '': 'Add model…',
      ...Object.fromEntries(
        catalog
          .slice()
          .sort(b ? (a, c) => rankCompare(b, a, c) : featuredOrder)
          .map((m) => [m.id, m.name]),
      ),
    }
  comparison.sort((a, c) =>
    !a || !c
      ? Number(!a) - Number(!c)
      : b
        ? rankCompare(b, byId(a), byId(c))
        : featuredOrder(byId(a), byId(c)),
  )
  const row = (title, render, cl = '') =>
    `<tr class="${cl}"><th scope="row">${title}</th>${comparison.map((id) => `<td>${id ? render(byId(id)) : '—'}</td>`).join('')}</tr>`
  dialog(
    'Compare models',
    `<p>${b ? testLabel(b) + ' · ' + scoresLabel(b) + ' · ' + benchmarkKind(b) + '.' : 'No shared benchmark for these versions. Compare access and pricing below.'} Prices in USD per million tokens.</p>
 <div class="compareScroll"><table class="matrix"><thead><tr><th>Model</th>${comparison.map((id, i) => `<th><select data-column="${i}" aria-label="Model ${i + 1}">${options(entries, id)}</select></th>`).join('')}</tr></thead><tbody>
 ${b ? row(testLabel(b), (m) => score(b, m.id), 'highlight') : ''}
 ${row('Provider', (m) => labs[m.lab])}${row('Input / 1M', (m) => cost(m, 0))}${row('Output / 1M', (m) => cost(m, 1))}
 ${row('Access', (m) => routeLink(m, true))}${row('Eligibility', (m) => m.requirement)}
 ${row('Delivery', (m) => m.license || m.delivery)}${row('Details', (m) => link(m.source, 'Source') + saveBtn(m))}
 </tbody></table></div>${b ? `<p class="fine">${b.limit} ${benchmarkLinks(b)}</p>` : ''}
 <div class="modalFoot">${action('savegroup', 'Save models', 'secondary')}${action('export', icon('download', 16) + 'Download PDF', 'primary')}</div>`,
    'wide',
  )
  panel.querySelectorAll('[data-column]').forEach(
    (el) =>
      (el.onchange = () => {
        const i = Number(el.dataset.column),
          v = el.value
        if (!v && comparison.filter(Boolean).length <= 2) {
          el.value = comparison[i]
          return
        }
        if (v && comparison.includes(v)) {
          el.value = comparison[i]
          notify('This model is already in the comparison.')
          return
        }
        comparison[i] = v
        showCompare(v)
      }),
  )
  if (focus)
    Array.from(panel.querySelectorAll('[data-column]'))
      .find((el) => el.value === focus)
      ?.focus()
}
function exportComparison() {
  const list = comparison.filter(Boolean).map(byId)
  if (list.length) AtlasBrief.models(list, commonTest())
  else notify('Choose at least one model to download a PDF.')
}
function persist() {
  store('saved', [...saved])
  updateNav()
  main
    .querySelectorAll('[data-save]')
    .forEach((el) => el.setAttribute('aria-pressed', String(saved.has(el.dataset.save))))
  if (inspected) {
    const btn = inspector.querySelector('[data-save]')
    if (btn) btn.outerHTML = saveBtn(byId(inspected), true)
  }
  if (section === 'saved') draw()
}
function redrawFocus(selector) {
  draw()
  main.querySelector(selector)?.focus({ preventScroll: true })
}
document.addEventListener('change', (e) => {
  const el = e.target
  if (el.dataset.switch) {
    const group = el.dataset.switch
    const selector = '[data-' + group + '="' + CSS.escape(el.value) + '"]'
    main.querySelector(selector)?.click()
    main.querySelector('[data-switch="' + group + '"]')?.focus({ preventScroll: true })
    return
  }
  if (el.id === 'metric') {
    pinned = el.value === 'auto' ? null : Number(el.value)
    sorting = null
    redrawFocus('#metric')
    return
  }
  if (el.id === 'benchmarkModel') {
    benchModel = el.value
    activeBench = preferredBenchmark(benchModel)
    category = ''
    find.value = ''
    closeDetails(false)
    updateBenchPath()
    redrawFocus('#benchmarkModel')
    return
  }
  if (el.id === 'benchmark') {
    activeBench = Number(el.value)
    if (!find.value) updateBenchPath(benchmarks[activeBench])
    redrawFocus('#benchmark')
  }
  if (el.id === 'testArea') {
    testArea = el.value
    redrawFocus('#testArea')
    return
  }
  if (el.id === 'group') {
    repoGroup = el.value
    redrawFocus('#group')
  }
  if (el.id === 'repoSort') {
    repoSort = el.value
    redrawFocus('#repoSort')
  }
  if (el.dataset.pick) {
    if (el.checked && chosen.length === 3) {
      el.checked = false
      notify('Choose up to three models. Clear a selection first.')
      return
    }
    chosen = el.checked ? [...chosen, el.dataset.pick] : chosen.filter((id) => id !== el.dataset.pick)
    redrawFocus(`[data-pick="${el.dataset.pick}"]`)
  }
})
function handleViews(d) {
  if ('jump' in d) {
    pendingSearch = find.value
    location.hash = d.jump
    return true
  }
  if ('collection' in d) {
    setCollection(d.collection)
    redrawFocus(`[data-collection="${collection}"]`)
    return true
  }
  if ('test' in d) {
    const i = Number(d.test)
    panel.close()
    const b = benchmarks[i]
    const modelId = inspected && b.values[inspected] != null ? inspected : ''
    closeDetails(false)
    if (section !== 'benchmarks') {
      location.hash = benchPath(modelId, b)
    } else {
      if (!browseBench().some(entry => entry.i === i)) {
        category = ''
        find.value = ''
        benchModel = modelId
      }
      activeBench = i
      if (!find.value) updateBenchPath(b)
      draw()
      window.scrollTo(0, 0)
      $('#benchmark')?.focus({ preventScroll: true })
    }
  } else if ('mode' in d) {
    view = d.mode
    redrawFocus(`[data-mode="${view}"]`)
  } else if ('category' in d) {
    category = d.category
    activeBench = preferredBenchmark(benchModel || modelForQuery())
    updateBenchPath()
    redrawFocus(`[data-category="${category}"]`)
  } else if ('access' in d) {
    programLab = ''
    clearGuideHash(d.access === 'partner')
    partnerTab = d.access === 'partner'
    find.value = ''
    redrawFocus(`[data-access="${d.access}"]`)
  } else return false
  return true
}
document.addEventListener('click', (e) => {
  if (e.target.closest('input,select,option,label')) return
  const hit = e.target.closest('button,a')
  if (hit?.matches('.skip')) {
    e.preventDefault()
    main.focus()
    return
  }
  if (!hit) {
    const row = e.target.closest('[data-row]')
    if (row) {
      row.querySelector('.model').focus()
      details(row.dataset.row)
    }
    return
  }
  if (hit.matches('a[href^="#"]')) {
    if (hit.hash === location.hash || (hit.hash === '#models' && !location.hash)) {
      e.preventDefault()
      enter()
      if (!activeGuide()) main.focus()
    }
    return
  }
  const d = hit.dataset
  if (handlePrograms(d)) return
  if (d.step) {
    const ids = shownIds()
    const id = ids[ids.indexOf(inspected) + Number(d.step)]
    if (id) details(id)
    return
  }
  if (d.remove) {
    chosen = chosen.filter((id) => id !== d.remove)
    draw()
    return
  }
  if (handleViews(d)) return
  if ('lab' in d) {
    lab = d.lab
    sorting = null
    delete filters.provider
    redrawFocus(`[data-lab="${d.lab}"]`)
  } else if ('sort' in d) {
    const field = d.sort === 'name' ? 'name' : Number(d.sort)
    sorting = sorting?.field === field ? (sorting.dir === 1 ? { field, dir: -1 } : null) : { field, dir: 1 }
    redrawFocus(`[data-sort="${d.sort}"]`)
  } else if (d.info) {
    details(d.info)
  } else if (d.save) {
    if (saved.has(d.save)) saved.delete(d.save)
    else saved.add(d.save)
    persist()
    hit.setAttribute('aria-pressed', saved.has(d.save))
    if (!hit.classList.contains('mark'))
      hit.innerHTML = icon('bookmark', 17) + (saved.has(d.save) ? 'Saved' : 'Save model')
  } else if (d.compare) beginCompare(d.compare)
  else
    switch (d.act) {
      case 'review-csv':
        exportReview()
        break
      case 'csv':
        downloadCSV()
        break
      case 'dismiss':
        closeDetails()
        break
      case 'ranking':
        explainOrder()
        break
      case 'best':
        if (!sorting) {
          if (main.querySelector('#metric')) {
            try {
              $('#metric').showPicker()
            } catch {
              $('#metric').focus()
            }
          }
        } else {
          sorting = null
          draw()
        }
        break
      case 'auto':
        sorting = null
        pinned = null
        draw()
        break
      case 'close':
        panel.close()
        break
      case 'clear':
        reset()
        if (section === 'benchmarks') {
          activeBench = 0
          updateBenchPath()
        }
        if (section === 'platforms') setCollection('')
        draw()
        main.focus()
        break
      case 'browse':
        location.hash = 'models'
        break
      case 'filters':
        filterDialog()
        break
      case 'compare':
        beginCompare()
        break
      case 'pricing':
        dialog(
          'Pricing and coverage',
          costNote + `<p>Last updated ${date}. Open a model for its source and access requirements.</p>`,
        )
        break

      case 'savegroup':
        comparison.filter(Boolean).forEach((id) => saved.add(id))
        persist()
        panel.querySelectorAll('[data-save]').forEach((b) => {
          b.setAttribute('aria-pressed', 'true')
          b.innerHTML = icon('bookmark', 17) + 'Saved'
        })
        hit.textContent = 'Models saved'
        break
      case 'export':
        exportComparison()
        break
    }
})
find.addEventListener('input', () => {
  clearGuideHash()
  if (section === 'benchmarks') {
    benchModel = ''
    const id = modelForQuery()
    if (category && find.value.trim() && catalog.some(m => includes(m.name))) category = ''
    activeBench = preferredBenchmark(id)
    updateBenchPath()
  }
  sorting = null
  draw({ searchOnly: true })
})
document.addEventListener('keydown', (e) => {
  if (panel.open) return
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    searchFocus()
    return
  }
  const open = document.body.classList.contains('menuOpen')
  if (e.key === 'Escape') {
    if (open) {
      menu(false)
      $('#menu').focus()
    } else if (inspected) closeDetails()
    else if (document.activeElement === find) {
      find.value = ''
      draw()
      document.body.classList.remove('searchOpen')
      syncShell()
      if ($('#smallSearch').offsetWidth) $('#smallSearch').focus()
    }
    return
  }
  if (e.key === 'Tab' && (open || (inspected && compact.matches))) {
    const active = open ? $('#rail') : inspector
    const links = [...active.querySelectorAll('button:not([disabled]),a[href],summary,input')].filter(
      (el) => el.getClientRects().length,
    )
    if (!links.length) return
    const i = links.indexOf(document.activeElement)
    if (i === -1 || (e.shiftKey && i === 0) || (!e.shiftKey && i === links.length - 1)) {
      e.preventDefault()
      links[e.shiftKey ? links.length - 1 : 0].focus()
    }
  }
  if (e.key === 'Enter' && document.activeElement === find) {
    const dst = main.querySelector('button.model,.recordHead a')
    if (!dst && main.querySelector('[data-jump]')) main.querySelector('[data-jump]').click()
    else (dst || main.querySelector('.dirItem a,.project a'))?.focus()
  }
})
enter()
