'use strict'
const assert = require('node:assert/strict'),
  fs = require('fs')
const { launch, portable } = require('./session.cjs')
;(async () => {
  const b = await launch()
  try {
    const p = await b.newPage({ viewport: { width: 1440, height: 960 }, colorScheme: 'light' })
    const errors = []
    p.on('pageerror', (e) => errors.push(e.message))
    await p.route(/^https?:/i, (route) => {
      errors.push(route.request().url())
      return route.abort()
    })
    p.setDefaultTimeout(8000)
    const start = portable
    const $ = (s) => p.locator(s),
      click = (s) => $(s).first().click(),
      act = (s) => click('[data-act="' + s + '"]')
    const count = async (n) => assert.equal(await $('tr[data-row]').count(), n)
    const nav = async (key) => {
      await click(`[data-view="${key}"]`)
      await p.waitForFunction((k) => section === k, key)
    }
    const ensure = async () =>
      assert.deepEqual(
        await p.evaluate(() =>
          [
            ...document.querySelectorAll(
              '#top,#pageTitle,#pageTitle h1,main,.workspace,.results,.catalog,.board,dialog[open],#inspect:not([hidden]),body',
            ),
          ]
            .filter((e) => e.scrollWidth > e.clientWidth + 2)
            .map((e) => [innerWidth, section, e.className, e.scrollWidth - e.clientWidth]),
        ),
        [],
      )
    await p.goto(start)
    await p.evaluate(() => document.fonts.ready)
    assert.equal(await $('#pageTitle h1').textContent(), 'Frontier AI for Cybersecurity')
    assert.equal(await $('.indexIntro a[href="#access"]').textContent(), (await p.evaluate(() => decisionList.length)) + ' access programs')
    assert.equal(await $('.indexIntro a[href="#repos"]').textContent(), 'open-source security tools')
    await count(await p.evaluate(() => catalog.length))
    const first = () => p.locator('[data-row]').first().getAttribute('data-row')
    const select = async (el, key) => $(el).selectOption(String(key))
    const file = async (name) => {
      let event = p.waitForEvent('download')
      await act(name)
      return fs.readFileSync(await (await event).path(), 'utf8')
    }
    assert.equal(await first(), 'titanium')
    assert.equal(await $('#top .date').textContent(), 'Last updated ' + (await p.evaluate(() => date)))
    assert.deepEqual(await $('.profiles a').evaluateAll((links) => links.map((a) => a.href)), [
      'https://github.com/KunalCyber',
      'https://www.linkedin.com/in/kunal-rk',
    ])
    let models = await $('tr[data-row]').evaluateAll((es) => es.map((e) => e.dataset.row))
    assert(
      models.indexOf('astra63') > models.indexOf('fable52') &&
        models.indexOf('gpt6') > models.indexOf('astra63'),
    )

    assert.deepEqual(models.slice(0, 6), ['titanium', 'fable52', 'astra63', 'mythos', 'neon4', 'gpt6'])
    assert(
      models.indexOf('guard86M') > 30 &&
        models.indexOf('gpt55') > models.indexOf('astra') &&
        models.indexOf('gpt55') > models.indexOf('astra62'),
    )
    await act('ranking')
    assert.equal(await $('.recommendNote li').count(), await p.evaluate(() => priorities[0].ids.length))
    await p.keyboard.press('Escape')
    await click('[data-info=astra63]')
    assert((await $('#inspect .selectionNote').innerText()).includes('GPT-5.5'))
    await act('dismiss')
    const recall = await p.evaluate(() => benchmarks.findIndex(b => b.test === 'Prompt Guard · recall'))
    assert(recall >= 0)
    await select('#metric', recall)
    assert.equal(await first(), 'guard86M')
    await act('auto')
    assert.equal(await first(), 'titanium')

    for (let name of ['openai', 'anthropic', 'google', 'microsoft', 'other', '']) {
      await click('[data-lab="' + name + '"]')
      assert(
        await p.evaluate(() =>
          [...document.querySelectorAll('tr[data-row]')].every(
            (r, i, a) => !i || featuredOrder(byId(a[i - 1].dataset.row), byId(r.dataset.row)) <= 0,
          ),
        ),
      )
    }
    await click('[data-lab=openai]')
    await click('[data-lab=""]')
    assert(await p.evaluate(() => document.querySelector('.toChart').getBoundingClientRect().height < 24))
    await click('[data-info=mythos]')
    await ensure()
    await click('#theme')
    await click('[data-step="1"]')
    assert.equal(await $('#inspectTitle').textContent(), 'Gemini 4 Neon')
    await click('[data-info=fable52]')
    await click('#inspect [data-save]')
    assert.equal(await $('#count').textContent(), '1')
    await click('[data-info=astra63]')
    assert.equal(await $('#inspectTitle').textContent(), 'GPT-6.3 Astra')
    await p.keyboard.press('Escape')
    await nav('benchmarks')
    await click('#theme')
    let download = await file('csv')
    assert(download.split('\n')[0].trimEnd().endsWith('"Benchmark reference"'))
    assert(download.split('\n')[1].trimEnd().endsWith('"https://cwe-bench.com/"'))
    assert(download.includes('Antigravity') && download.includes('77.1'))
    assert.equal(download.split('\n').length, 17)
    const N = await p.evaluate(() => benchmarks.length)
    for (let i = 0; i < N; i++) {
      await select('#benchmark', i)
      assert((await $('.testMeaning').textContent()).length > 30, 'Metric ' + i)
      assert((await $('.categoryIntro').textContent()).length > 60)
      let verify = await p.evaluate(() => {
        const b = benchmarks[activeBench]
        const refs = Array.from(document.querySelectorAll('.board .benchmarkLinks a'), a => a.getAttribute('href'))
        const expected = new Set([b.website, b.source])
        if (refs.length !== expected.size || [...expected].some(url => !refs.includes(url))) return false
        let ids = Array.from(document.querySelectorAll('.plotRow .model'), (x) => x.dataset.info)
        return (
          ids.length === Object.keys(b.values).length &&
          (b.unranked ||
            ids.every((id, i) => i === 0 || (b.values[ids[i - 1]] - b.values[id]) * (b.lower ? -1 : 1) >= 0))
        )
      })
      assert(verify, 'Chart ' + i)
    }
    await nav('benchmarks')
    // The default leaderboard is one study. Models evaluated elsewhere must be discoverable.
    const goMythos = '.benchShortcuts [href="#benchmarks/model/mythos"]'
    assert(await $(goMythos).isVisible())
    await click(goMythos)
    await p.waitForSelector('.benchFocus [data-info="mythos"]')
    assert.equal(await $('#benchmarkModel').inputValue(), 'mythos')
    assert.equal(await $('#benchmark option').count(), 2)
    assert.match(await $('.benchFocus').innerText(), /89\.6%/)
    await $('.benchShortcuts button').filter({ hasText: 'CyScenarioBench' }).click()
    assert.match(await $('.benchFocus').innerText(), /76\.3%/)
    assert.match(await $('.board').innerText(), /unranked/i)
    assert.equal(await p.evaluate(() => location.hash), '#benchmarks/model/mythos/17')
    await p.reload()
    await p.waitForSelector('.benchFocus [data-info="mythos"]')
    assert.match(await $('.benchFocus').innerText(), /76\.3%/)
    await click('[data-mode=data]')
    assert.match(await $('.rawScores tr.benchFocus').innerText(), /76\.3%/)
    await click('[data-mode=chart]')
    await select('#benchmarkModel', '')
    await click('[data-category="AI safeguards"]')
    await $('#find').fill('Mythos')
    assert.equal(await $('#benchmark option').count(), 2)
    assert.equal(await $('.board h2').textContent(), 'CVE Rediscovery')
    await $('#find').fill('Mythos 5.1')
    assert.match(await $('.benchFocus').innerText(), /78\.3%/)
    await $('#find').fill('')
    const verified = await p.evaluate(() => {
      const choose = (selector, value) => {
        const el = document.querySelector(selector)
        el.value = value
        el.dispatchEvent(new Event('change', { bubbles: true }))
      }
      let results = 0
      for (const m of catalog) {
        choose('#benchmarkModel', m.id)
        const studies = benchmarks.filter(b => b.values[m.id] != null)
        const picker = document.querySelector('#benchmark')
        const mismatch = msg => { throw Error(m.name + ' · ' + msg) }
        if (!studies.length) {
          if (picker || document.querySelector('[data-act=csv],.board') ||
              !document.querySelector('.blank').textContent.includes(m.name)) mismatch('no evidence')
          continue
        }
        if (picker.options.length !== studies.length || benchmarks[activeBench] !== featured.get(m.id).test)
          mismatch('coverage')
        for (const study of studies) {
          choose('#benchmark', benchmarks.indexOf(study))
          const selected = document.querySelector('.plotRow.benchFocus')
          if (benchmarks[activeBench] !== study || selected?.querySelector('.model')?.dataset.info !== m.id ||
              selected.querySelector('b').textContent !== score(study, m.id)) mismatch(study.test)
          results++
        }
      }
      return [catalog.length, results, numberScores]
    })
    assert.equal(verified[1], verified[2])
    console.log('Model lookup verified for', verified[0], 'models and', verified[1], 'results.')
    await select('#benchmarkModel', 'm5nano')
    await act('clear')
    assert.equal(await $('#benchmark option').count(), N)
    assert.equal(await $('#benchmarkModel').inputValue(), '')
    await click('[data-category="AI safeguards"]')
    await click('[data-category="Threat intelligence"]')
    await click('[data-category=""]')
    await click('[data-mode=data]')
    for (let i = 0; i < N; i++) {
      await select('#benchmark', i)
      assert(
        await p.evaluate(() => {
          let b = benchmarks[activeBench]
          let ids = Array.from(document.querySelectorAll('.rawScores .model'), (x) => x.dataset.info)
          return (
            ids.length === Object.keys(b.values).length &&
            (b.unranked ||
              ids.every(
                (id, i) => i === 0 || (b.values[ids[i - 1]] - b.values[id]) * (b.lower ? -1 : 1) >= 0,
              ))
          )
        }),
        'Table ' + i,
      )
    }
    await nav('models')
    assert.equal(await first(), 'titanium')
    await nav('benchmarks')
    assert.equal(await $('.plot').count(), 1)
    await nav('models')
    await count(await p.evaluate(() => catalog.length))
    assert.equal(await $('tr[data-row] .byModel').count(), await p.evaluate(() => featured.size))
    assert.equal(
      await $('tr[data-row] .missing').count(),
      await p.evaluate(() => catalog.length - featured.size),
    )
    assert(
      await p.evaluate(() =>
        [...document.querySelectorAll('tr[data-row]')].every((e, i) => {
          let id = e.dataset.row
          const pick = featured.get(id)
          return pick
            ? e.querySelector('.byModel b').textContent === score(pick.test, id) &&
                e.querySelector('.byModel').innerText.includes(pick.label)
            : !coverage(byId(id)).length
        }),
      ),
    )
    await p.waitForFunction(() =>
      [...document.querySelectorAll('main img')].every((i) => i.complete && i.naturalWidth > 0),
    )
    assert.equal(await $('.glyph').count(), 0)
    assert(
      await p.evaluate(() =>
        [...document.querySelectorAll('tr[data-row]')].every(
          (r, i, a) => !i || featuredOrder(byId(a[i - 1].dataset.row), byId(r.dataset.row)) < 0,
        ),
      ),
    )
    await click('[data-lab=anthropic]')
    await click('[data-info=mythos]')
    assert((await $('#inspect').innerText()).includes('89.6%'))
    await click('.inspectTest')
    await p.waitForFunction(() => section === 'benchmarks')
    assert.equal(await $('.plotRow .model').count(), 2)
    assert((await $('.board').innerText()).includes('78.3%'))
    await nav('models')
    await click('[data-info=m5nano]')
    assert((await $('#inspect').innerText()).includes('exact model'))
    await act('dismiss')
    await act('compare')
    assert((await file('export')).includes('CWE-bench'))
    assert.equal(await $('.matrix .highlight td').first().textContent(), '77.1%')
    await act('close')
    await click('[data-pick=mythos]')
    await click('[data-pick=titanium]')
    await act('compare')
    assert((await file('export')).includes('No shared benchmark'))
    await act('close')
    await nav('models')

    for (let i = 0; i < N; i++) {
      await select('#metric', i)
      assert(
        await p.evaluate(() => {
          const b = benchmarks[pinned]
          const ids = Array.from(document.querySelectorAll('tr[data-row]'), (x) => x.dataset.row)
          const n = Object.keys(b.values).length
          return (
            ids.length === catalog.length &&
            ids.slice(n).every((id) => b.values[id] == null) &&
            ids
              .slice(0, n)
              .every(
                (id, i) =>
                  b.values[id] != null &&
                  (i === 0 || b.unranked || (b.values[ids[i - 1]] - b.values[id]) * (b.lower ? -1 : 1) >= 0),
              )
          )
        }),
        'Model index ' + i,
      )
    }
    console.log('Correct ordering for all ' + N + ' chart, table, model-index evaluations and pinned view.')
    await select('#metric', 'auto')
    await click('[data-lab="openai"]')
    assert.equal(await first(), 'astra63')
    await click('[data-lab="microsoft"]')
    assert.equal(await first(), 'mai')
    await click('[data-lab="other"]')
    assert((await $('tr[data-row]').count()) > 20)
    await click('[data-lab=""]')
    await count(await p.evaluate(() => catalog.length))
    await act('filters')
    await select('[name=provider]', 'cisco')
    await click('#filterForm [type=submit]')
    await count(5)
    await act('clear')
    await count(await p.evaluate(() => catalog.length))
    await $('#find').fill('FoundationSec')
    await count(3)
    await $('#find').fill('Mistral 5 Nano')
    await count(1)
    assert.equal(await $('tr[data-row] [data-field=Input]').textContent(), '$0.105')
    await $('#find').fill('DeepSeek V4.1')
    await count(2)
    assert.equal(await first(), 'ds1017')
    await $('#find').fill('')
    await click('[data-sort="0"]')
    assert.equal(await first(), 'luna')
    await act('best')
    assert.equal(await first(), 'titanium')
    await click('[data-pick="astra63"]')
    await click('[data-pick="titanium"]')
    await act('compare')
    assert.equal(await $('.matrix .highlight td').first().textContent(), '77.1%')
    await select('[data-column="2"]', 'fable52')
    await act('savegroup')
    assert((await file('export')).includes('Claude Fable 5.2'))
    await act('close')
    await nav('saved')
    await count(3)
    await p.reload()
    await count(3)
    await nav('weights')
    await count(25)
    assert(
      await p.evaluate(() =>
        [...document.querySelectorAll('tr[data-row]')].every(
          (r, i, a) => i === 0 || featuredOrder(byId(a[i - 1].dataset.row), byId(r.dataset.row)) <= 0,
        ),
      ),
    )
    await click('#theme')
    await click('#theme')
    await nav('models')
    await $('#find').fill('strix')
    await click('[data-jump=repos]')
    await p.waitForFunction(() => section === 'repos')
    assert.equal(await $('[data-project]').count(), 1)
    assert((await file('review-csv')).includes('usestrix/strix'))
    await $('#find').fill('')
    await click('[data-collection=testing]')
    assert.equal(
      await $('.dirName svg')
        .first()
        .evaluate((e) => getComputedStyle(e).color),
      'rgb(21, 84, 208)',
    )
    assert.equal(await $('[data-project] h3 a[href^="https://github.com/"]').count(), 6)
    assert.equal(await $('.stars b').count(), await p.evaluate(() => testingProjects.length))
    const review = (await file('review-csv')).split('\r\n').slice(1)
    const expected = await p.evaluate(() => testingProjects.map((p) => p.url))
    const exported = review.map((line) => line.split('","')[1])
    assert.deepEqual(exported.sort(), expected.sort())
    assert(exported.every((url) => new URL(url).origin === 'https://github.com'))
    await click('[data-collection=defense]')
    assert(!(await $('.projectGrid').innerText()).match(/socbench|sec-ace/i))
    assert.equal(await $('.project').count(), 18)
    assert.equal(await $('.weeks').count(), 0)
    await nav('risk')
    assert.equal(
      await $('.dirName svg')
        .first()
        .evaluate((e) => getComputedStyle(e).color),
      'rgb(21, 84, 208)',
    )
    await click('#theme')
    assert.equal(
      await $('.dirName svg')
        .first()
        .evaluate((e) => getComputedStyle(e).color),
      'rgb(129, 181, 255)',
    )
    await click('#theme')
    assert.equal(await $('[data-provider] h3 a[href^="https://"]').count(), 6)
    assert.equal(await $('.does').count(), 6)
    assert.equal(await $('[data-provider]').count(), 6)
    assert((await file('review-csv')).includes('abliteration.ai'))
    await nav('access')
    assert.equal(await $('.record').count(), 11)
    assert.equal(
      await $('[data-route=mistral] .primary').getAttribute('href'),
      'https://admin.mistral.ai/organization/api-keys',
    )
    assert(
      await p.evaluate(() =>
        Array.from(document.querySelectorAll('.programCard')).every(
          (card) =>
            card.querySelector('.guideText') &&
            card.querySelector('.modelLink') &&
            [...card.querySelectorAll('.modelLink')].every(
              (el, i, a) => i === 0 || featuredOrder(byId(a[i - 1].dataset.info), byId(el.dataset.info)) <= 0,
            ),
        ),
      ),
    )
    assert.equal(await $('.guideGrid').count(), 11)
    assert.equal(
      await $('[data-route=fairwind] .primary').getAttribute('href'),
      'https://cloud.google.com/resources/fairwind-program',
    )
    await $('#find').fill('Mythos')
    await click('[data-route=cvp] summary')
    await $('#find').fill('')
    await click('[data-access=partner]')
    assert.equal(await $('.record').count(), 6)
    await $('.labmark.aws').scrollIntoViewIfNeeded()
    await p.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
    await click('#theme')
    assert(
      await p.evaluate(() =>
        ['aws', 'tempo'].every((l) => document.querySelector('.labmark.' + l + ' img').naturalWidth > 0),
      ),
    )
    await click('#theme')
    assert.equal(await $('.labmark.aws img').count(), 1)
    await nav('models')
    for (const width of [320, 390, 640, 641, 768, 920, 951, 1024, 1239, 1240, 1366, 1440, 1920]) {
      await p.setViewportSize({ width, height: 860 })
      const location = width <= 950 ? '#bottom .navUpdated' : '#top .date'
      await p.waitForSelector(location + ' + .profiles', { state: 'attached' })
      assert.equal(await $('.profiles').isVisible(), width > 950)
      await ensure()
      await click('[data-info=titanium]')
      await ensure()
      await act('dismiss')
      if (width < 951) {
        await click('#smallSearch')
        await $('#find').fill('mistral 5')
        await count(2)
        await click('#smallSearch')
        await count(await p.evaluate(() => catalog.length))
      }
      if ([320, 390, 641, 951, 1240, 1440].includes(width))
        for (const section of [
          'repos',
          'platforms',
          'access',
          'risk',
          'benchmarks',
          'methodology',
          'weights',
          'models',
        ]) {
          if (width <= 950) {
            await click('#menu')
            assert(await $('.profiles').isVisible())
          }
          await nav(section)
          await ensure()
          if (section === 'access') {
            await click('.programCard summary')
            await ensure()
          }
        }
    }
    await click('#menu')
    assert(await $('#top .profiles').isVisible())
    await click('#smallSearch')
    await $('#find').fill('Gemini Titanium')
    await count(1)
    await click('#smallSearch')
    await click('#menu')
    assert.deepEqual(errors, [])
    console.log('Filtered lists, scoring, panels, CSV, PDF, bookmarks, menus and 13 widths passed offline.')
  } finally {
    await b.close()
  }
})().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
