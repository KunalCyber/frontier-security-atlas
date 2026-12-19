'use strict'
const { chromium } = require('playwright-core')
const fs = require('node:fs')
const path = require('node:path')
const { pathToFileURL } = require('node:url')
const assert = require('node:assert/strict')

const root = path.join(__dirname, '..', 'public')
const base = 'https://atlas.invalid/preview/'
const portable = pathToFileURL(path.join(__dirname, '..', 'dist', 'Frontier-Security-Atlas.html')).href

function launch() {
  return chromium.launch({
    channel: 'chrome',
    args: ['--disable-background-networking', '--disable-extensions'],
  })
}

// Map a reserved HTTPS origin to the local files. Exercise the same policy as
// the static release while preventing tests from contacting external websites.
async function loadSite(browser, offline = false) {
  const p = await browser.newPage({
    viewport: { width: 1440, height: 920 },
    colorScheme: 'light',
    serviceWorkers: 'block',
  })
  const errors = []
  p.on('pageerror', (e) => errors.push(e.message))
  p.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text())
  })
  const headers = Object.fromEntries(
    fs
      .readFileSync(path.join(root, '_headers'), 'utf8')
      .trim()
      .split(/\r?\n/)
      .slice(1)
      .filter((line) => !line.trimStart().startsWith('! '))
      .map((line) => {
        const i = line.indexOf(':')
        return [line.slice(0, i).trim(), line.slice(i + 1).trim()]
      }),
  )
  await p.route(/^https?:\/\//, (r) => {
    const u = new URL(r.request().url())
    if (offline || !u.href.startsWith(base)) {
      errors.push('External request ' + u.href)
      return r.abort()
    }
    const f = path.resolve(root, u.pathname.slice('/preview/'.length))
    if (!f.startsWith(root + path.sep)) return r.abort()
    return r.fulfill({ path: f, headers })
  })
  p.setDefaultTimeout(8000)
  await p.goto(offline ? portable : base + 'index.html?token=PRIVATE_TEST_MARKER')
  await p.waitForSelector('tr[data-row]')
  await p.evaluate(() => document.fonts.ready)
  return { p, verify: () => assert.deepEqual(errors, []) }
}
module.exports = { launch, loadSite, base, portable }
