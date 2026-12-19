'use strict'
// Exercise real download handlers, intercept the final Blob, and check it with
// an independent PDF reader. Only a small batch crosses the browser at once.
const { launch, loadSite } = require('./session.cjs')
const { availableParallelism } = require('node:os')
const { spawn } = require('node:child_process')
const { once } = require('node:events')
const path = require('node:path')
const assert = require('node:assert/strict')

function prepare(mode) {
  function subsets(ids) {
    const result = []
    ids.forEach((x, i) => {
      for (let j = 0; j < i; j++) {
        result.push([ids[j], x])
        for (let k = 0; k < j; k++) result.push([ids[k], ids[j], x])
      }
    })
    return result
  }
  const choices = finderChoices.reduce(
    (prev, key) =>
      prev.flatMap((a) => Object.keys(finderField(key, a)[1]).map((value) => ({ ...a, [key]: value }))),
    [{}],
  )
  if (mode === 'finder' || mode === 'offline') {
    document.querySelector('#railFinder').click()
    window.cases = choices
  } else if (mode === 'programs') {
    window.cases = subsets(decisionList.map((d) => d.id)).map((ids) => ({ ids }))
    for (const answers of choices) {
      const { ids } = recommendPrograms(answers)
      if (ids.length > 1) window.cases.push({ ids, answers })
    }
  } else if (mode === 'models') {
    window.cases = subsets(catalog.map((m) => m.id)).map((ids) => ({ ids }))
  } else {
    window.cases = benchmarks.flatMap((b, index) =>
      b.unranked ? [] : subsets(Object.keys(b.values)).map((ids) => ({ ids, index })),
    )
  }
  const original = HTMLAnchorElement.prototype.click
  HTMLAnchorElement.prototype.click = function () {
    if (!this.download) return original.call(this)
    window.exportName = this.download
  }
  URL.createObjectURL = (blob) => {
    window.exportBlob = blob
    return 'blob:https://atlas.invalid/test'
  }
  URL.revokeObjectURL = () => {}
  return window.cases.length
}

async function batch({ mode, offset, size }) {
  const offline = mode === 'offline'
  const root = location.origin + location.pathname + '#'
  const rows = []
  for (const id of window.cases.slice(offset, offset + size)) {
    const text = [],
      urls = []
    const check = (ok, why) => {
      if (!ok) throw Error(why + ' ' + JSON.stringify(id))
    }
    const guide = (d, a) => {
      if (!offline) urls.push(root + programHash(d, a))
    }
    const program = (d, a) => {
      text.push(d.name)
      urls.push(programAction(d, a)[1], d.source)
      guide(d, a)
    }
    window.exportBlob = null
    window.exportName = ''
    if (mode === 'finder' || offline) {
      panel.querySelector('[data-prog-reset]')?.click()
      for (const key of finderChoices) {
        const field = panel.querySelector('input[name="' + key + '"][value="' + id[key] + '"]')
        check(field, 'Missing answer')
        field.click()
        const next = panel.querySelector('[type=submit]')
        check(!next.disabled, 'Disabled step')
        next.click()
        text.push(finderField(key, id)[1][id[key]])
      }
      const result = recommendPrograms(id)
      text.push(result.title)
      check(panel.querySelector('#finderOutcome').textContent === result.title, 'Outcome')
      check(
        [...panel.querySelectorAll('[data-result]')].map((r) => r.dataset.result).join() ===
          result.ids.join(),
        'Cards',
      )
      for (const key of result.ids) {
        const d = decisionPrograms[key]
        const card = panel.querySelector('[data-result="' + key + '"]')
        check(
          card.querySelector('[data-prog-go]') &&
            card.querySelector('a').href === new URL(programAction(d, id)[1]).href,
          'Application',
        )
        program(d, id)
      }
      if (result.source) urls.push(result.source[1])
      if (result.section && !result.ids.length && !offline)
        urls.push(root + finderDestination(result.section, id))
      for (const key of result.alternatives || []) {
        const d = decisionPrograms[key],
          a = { ...id, deployment: 'any' }
        text.push(d.name)
        const hash = '#' + programHash(d, a)
        check(panel.querySelector('.finderIntro a[href="' + hash + '"]'), 'Missing conditional link')
        if (offline) urls.push(d.source)
        else guide(d, a)
      }
      panel.querySelector('[data-prog-brief]').click()
    } else if (mode === 'programs') {
      programCompare = [...id.ids]
      comparisonFromFinder = !!id.answers
      finderAnswers = id.answers || {}
      comparePrograms()
      for (const key of id.ids) program(decisionPrograms[key], finderAnswers)
      panel.querySelector('[data-prog-export]').click()
    } else {
      comparison = [...id.ids]
      pinned = id.index ?? null
      const b = commonTest()
      if (id.index != null) check(b === benchmarks[id.index], 'Pinned benchmark')
      if (b) {
        text.push(b.test, b.metric, b.lower ? 'Lower is better' : 'Higher is better')
        urls.push(b.source, b.website)
      }
      for (const key of id.ids) {
        const m = byId(key)
        text.push(m.name)
        if (b) text.push(score(b, key))
        urls.push(m.source, routeUrl(m))
      }
      exportComparison()
    }
    check(exportName.endsWith('.pdf') && exportBlob?.type === 'application/pdf', 'Download')
    const data = String.fromCharCode(...new Uint8Array(await exportBlob.arrayBuffer()))
    check(data.startsWith('%PDF-1.5') && data.endsWith('%%EOF\n'), 'Envelope')
    check(!data.includes('PRIVATE_TEST_MARKER') && !data.includes('file:///'), 'Private location')
    rows.push({
      id,
      offline,
      text,
      urls: urls.map((u) => new URL(u).href),
      pages: mode === 'programs' ? 2 : 1,
      bytes: btoa(data),
    })
  }
  return rows
}
async function run(browser, mode, part, parts) {
  const { p, verify } = await loadSite(browser, mode === 'offline')
  const parser = spawn(process.env.PYTHON || 'python', ['-B', path.join(__dirname, 'verify_pdf.py')], {
    stdio: ['pipe', 'pipe', 'inherit'],
    windowsHide: true,
  })
  const done = once(parser, 'close')
  let parsed = '',
    failure
  parser.stdout.on('data', (v) => (parsed += v))
  parser.on('error', (err) => {
    failure = err
  })
  parser.stdin.on('error', (err) => {
    failure = err
  })
  try {
    const count = await p.evaluate(prepare, mode)
    assert(count > 0)
    const start = Math.floor(count * part / parts)
    const end = Math.floor(count * (part + 1) / parts)
    for (let offset = start; offset < end; offset += 32) {
      const size = Math.min(32, end - offset)
      if (failure) throw failure
      const rows = await p.evaluate(batch, { mode, offset, size })
      const data = rows.map((r) => JSON.stringify(r) + '\n').join('')
      await new Promise((resolve, reject) =>
        parser.stdin.write(data, (err) => (err ? reject(err) : resolve())),
      )
    }
    parser.stdin.end()
    assert.equal((await done)[0], 0)
    assert.equal(Number(parsed), end - start)
    verify()
    return { total: count, parsed: Number(parsed) }
  } finally {
    parser.stdin.destroy()
    await p.close()
  }
}

;(async () => {
  const browser = await launch()
  try {
    const modes = ['finder', 'offline', 'programs', 'pinned', 'models']
    const selected = process.argv.slice(2)
    for (const mode of selected.length ? selected : modes) {
      assert(modes.includes(mode))
      // Model pairs and trios dominate the run. Give each reader a disjoint range.
      const parts = mode === 'models' ? Math.min(4, Math.ceil(availableParallelism() / 2)) : 1
      const results = await Promise.all(Array.from({ length: parts }, (_, i) => run(browser, mode, i, parts)))
      const verified = results.reduce((sum, group) => sum + group.parsed, 0)
      assert.equal(verified, results[0].total)
      console.log(mode, verified, 'PDFs parsed and verified')
    }
  } finally {
    await browser.close()
  }
})().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
