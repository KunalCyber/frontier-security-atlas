'use strict'
const { launch, loadSite, base } = require('./session.cjs')
const assert = require('node:assert/strict')
const fs = require('node:fs')

async function checkState(p) {
  const theme = () => p.evaluate(() => document.documentElement.dataset.theme)
  const selected = () => p.evaluate(() => [...chosen])
  const bookmarks = () => p.evaluate(() => [...saved])
  await p.click('#theme')
  await p.reload()
  assert.equal(await theme(), 'dark')
  for (const [serialized, expected] of [
    ['{}', []],
    ['null', []],
    ['"junk"', []],
    ['[', []],
    ['["titanium","titanium","missing",null]', ['titanium']],
  ]) {
    await p.evaluate((s) => {
      localStorage.setItem('frontier.saved', s)
      localStorage.setItem('frontier.theme', 'light')
    }, serialized)
    await p.reload()
    assert.equal(await theme(), 'light')
    assert.deepEqual(await bookmarks(), expected)
    assert.equal(await p.locator('tr[data-row]').count(), await p.evaluate(() => catalog.length))
  }
  await p.click('[data-pick=titanium]')
  for (const close of [() => p.keyboard.press('Escape'), () => p.click('#panel [data-act=close]')]) {
    await p.click('[data-act=compare]')
    await close()
    await p.waitForSelector('dialog[open]', { state: 'hidden' })
    assert.deepEqual(await selected(), ['titanium'])
  }
  await p.click('[data-act=compare]')
  await p.click('[data-act=savegroup]')
  await p.keyboard.press('Escape')
  assert.deepEqual(await selected(), ['titanium'])
  assert.equal((await bookmarks()).length, 3)
  assert(
    await p.evaluate(
      () =>
        ['=1', ' +1', '-5', '@risk', '\t=1', '＝1'].every((t) => csvCell(t).startsWith('"\'')) &&
        csvCell(-5) === '"-5"' &&
        csvCell('a"b') === '"a""b"',
    ),
  )
  await p.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', {
      get() {
        throw new Error('Storage unavailable')
      },
    })
  })
  await p.reload()
  assert.equal(await theme(), 'light')
  assert.deepEqual(await bookmarks(), [])
  await p.click('#theme')
  assert.equal(await theme(), 'dark')
}
async function checkNavigation(p) {
  const open = async (hash) => {
    await p.goto(base + 'index.html?token=PRIVATE_TEST_MARKER#' + hash)
    await p.waitForFunction((h) => location.hash === '#' + h, hash)
  }
  for (const hash of [
    'constructor',
    '__proto__',
    'access/toString',
    'access/blue/invalid',
    'platforms/__proto__',
  ]) {
    await open(hash)
    await p.waitForSelector('tr[data-row]')
  }
  await open('platforms/open')
  await p.waitForFunction(() => collection === 'open' && section === 'platforms')
  await p.click('[data-collection=paid]')
  assert.equal(new URL(p.url()).hash, '#platforms/paid')
  await p.goBack()
  await p.waitForFunction(() => collection === 'open')
  await p.goForward()
  await p.waitForFunction(() => collection === 'paid')
  await p.reload()
  assert(await p.evaluate(() => collection === 'paid'))
  await open('models')
  await p.waitForSelector('tr[data-row]')
}
async function checkFinder(p) {
  const answer = async (value) => {
    await p.locator('.choiceRow:has([value="' + value + '"])').click()
    await p.click('#programQuestions [type=submit]')
  }
  const run = async (values) => {
    await p.click('#railFinder')
    if (await p.locator('[data-prog-reset]').count()) await p.click('[data-prog-reset]')
    for (const v of values) await answer(v)
  }
  const action = async (url) => {
    await p.waitForSelector('[data-route=blue] .primary')
    assert.equal(await p.locator('[data-route=blue] .primary').getAttribute('href'), url)
  }
  for (const [org, suffix, url] of [
    ['individual', 'personal', 'https://chatgpt.com/cyber'],
    ['government', 'government', 'https://openai.com/form/enterprise-trusted-access-for-cyber/'],
    ['business', 'workspace', 'https://chatgpt.com/admin/status-and-access'],
  ]) {
    await run([org, 'defense', 'app', 'internal'])
    assert.equal(await p.locator('[data-result=blue] a').getAttribute('href'), url)
    await p.click('#panel [data-prog-compare]')
    await p.click('#panel [data-prog-go=blue]')
    await action(url)
    assert.equal(new URL(p.url()).hash, '#access/blue/' + suffix)
    await p.reload()
    await action(url)
    await p.click('[data-route=blue] [data-prog-compare]')
    await p.click('#panel [data-prog-go=blue]')
    await action(url)
  }
  await run(['business', 'assess', 'local', 'internal'])
  await p.click('dialog [data-prog-go=platforms]')
  await p.waitForFunction(() => section === 'platforms' && collection === 'open')
  await p.click('#railFinder')
  await p.click('[data-prog-answer="2"]')
  await answer('product')
  await p.click('dialog [data-prog-go=platforms]')
  await p.waitForFunction(() => section === 'platforms' && collection === 'paid')
  await run(['critical', 'pentest', 'joint', 'board'])
  assert.equal(await p.locator('[data-result]').count(), 3)
  const [download] = await Promise.all([p.waitForEvent('download'), p.click('[data-prog-brief]')])
  assert.match(download.suggestedFilename(), /Assessment-Brief.*\.pdf$/)
  const bytes = fs.readFileSync(await download.path()).toString('latin1')
  assert(bytes.startsWith('%PDF-1.5') && !bytes.includes('PRIVATE_TEST_MARKER'))
  await p.keyboard.press('Escape')
}
async function checkPrivacy(browser, offline) {
  const { p, verify } = await loadSite(browser, offline)
  if (offline) {
    const policy = await p.locator('meta[http-equiv="Content-Security-Policy"]').getAttribute('content')
    assert(policy.includes("default-src 'none'") && policy.includes("script-src 'sha256-"))
    assert(!policy.includes('unsafe-'))
  }
  for (const key of ['models', 'benchmarks', 'weights', 'access', 'repos', 'platforms', 'risk', 'methodology']) {
    await p.click('[data-view="' + key + '"]')
    await p.waitForFunction((key) => section === key, key)
    const external = await p.locator('a[href^="https:"]').evaluateAll(links => links.every(a =>
      a.target === '_blank' && a.relList.contains('noopener') && a.relList.contains('noreferrer'),
    ))
    assert(external, key)
    assert.equal(await p.locator('[style]').count(), 0, key)
    if (key === 'models' || key === 'benchmarks') {
      if (key === 'models') await p.locator('[data-info=titanium]').first().click()
      const bar = p.locator(key === 'models' ? '#inspect .scale svg' : '.plotScale .bar').first()
      const [width, track, percent] = await bar.evaluate(el => [
        el.getBoundingClientRect().width, el.parentElement.clientWidth, parseFloat(el.getAttribute('width')),
      ])
      assert(width > 0 && Math.abs(width - track * percent / 100) < 1, key)
      if (key === 'models') await p.keyboard.press('Escape')
    }
  }
  assert.equal((await p.context().cookies()).length, 0)
  verify()
  await p.close()
}
;(async () => {
  const browser = await launch()
  try {
    await checkPrivacy(browser, false)
    await checkPrivacy(browser, true)
    const { p, verify } = await loadSite(browser)
    await p.goto(base + 'index.html#finder')
    await p.waitForSelector('dialog[open] #programQuestions')
    assert.equal(new URL(p.url()).hash, '#models')
    await p.keyboard.press('Escape')
    await p.goto(base + 'index.html')
    await checkNavigation(p)
    await checkFinder(p)
    await p.goto(base + 'index.html')
    await checkState(p)
    verify()
    console.log(
      'Storage, CSV, navigation, Finder routes, download privacy and comparison checks passed under release headers.',
    )
  } finally {
    await browser.close()
  }
})().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
