'use strict'
// The site also ships as a single offline file. Use native PDF text and links,
// with static instances of the same Geist font used in the interface.
const AtlasBrief = (() => {
  const W = 595,
    H = 842,
    L = 43,
    R = W - L,
    B = R - L
  const ink = '131E33',
    soft = '43516A',
    accent = '164BCC',
    line = 'D4DDE9',
    tint = 'F0F5FF'
  const num = (n) => +n.toFixed(2)
  const rgb = (hex) =>
    hex
      .match(/../g)
      .map((byte) => num(parseInt(byte, 16) / 255))
      .join(' ')
  const clean = (t) =>
    String(t ?? '')
      .replace(/[‐‑–—−]/g, '-')
      .replace(/→|↗/g, '')
      .replace(/≥/g, '>=')
      .replace(/≤/g, '<=')
      .replace(/[★☆*]/g, '')
      .replace(/\s+/g, ' ')
      .trim()
  const code = (c) => {
    const i = pdfType.map.indexOf(c)
    return i < 32 ? 63 : i
  }
  const literal = (t) => '(' + t.replace(/[()\\]/g, '\\$&').replace(/[\r\n]/g, ' ') + ')'
  const pdfText = (t) => literal(Array.from(clean(t), (c) => String.fromCharCode(code(c))).join(''))
  const width = (s, size, bold = 0) =>
    (Array.from(clean(s)).reduce((n, c) => n + pdfType.faces[bold].widths[code(c)], 0) * size) / 1000
  function wrap(s, limit, size, bold) {
    const rows = []
    let last = ''
    for (const word of clean(s).split(' ')) {
      const joined = last ? last + ' ' + word : word
      if (last && width(joined, size, bold) > limit) {
        rows.push(last)
        last = word
      } else last = joined
    }
    if (last) rows.push(last)
    return rows
  }
  function buildFile(pages, title) {
    const objects = [null, '', '']
    const add = (s) => objects.push(s) - 1
    const stream = (s, info = '') => add(`<< /Length ${s.length} ${info} >>\nstream\n${s}\nendstream`)
    const fonts = pdfType.faces.map((f, i) => {
      const data = stream(atob(f.data), `/Filter /FlateDecode /Length1 ${f.length}`)
      const fd = add(
        `<< /Type /FontDescriptor /FontName /${f.name} /Flags 32 /FontBBox [${f.bbox.join(' ')}] /Ascent ${f.asc} /Descent ${f.desc} /CapHeight ${f.cap} /ItalicAngle 0 /StemV ${i ? 110 : 80} /FontFile2 ${data} 0 R >>`,
      )
      return add(
        `<< /Type /Font /Subtype /TrueType /BaseFont /${f.name} /FirstChar 32 /LastChar 255 /Widths [${f.widths.slice(32).join(' ')}] /Encoding /WinAnsiEncoding /FontDescriptor ${fd} 0 R >>`,
      )
    })
    const info = add(
      `<< /Title ${pdfText(title)} /Author (Frontier Security Atlas) /Creator (Frontier Security Atlas) >>`,
    )
    const kids = pages.map((page) => {
      const body = stream(page.ops.join('\n'))
      const refs = page.links.map(({ url, rect }) =>
        add(
          `<< /Type /Annot /Subtype /Link /Rect [${rect.map(num).join(' ')}] /Border [0 0 0] /A << /S /URI /URI ${literal(url)} >> >>`,
        ),
      )
      return add(
        `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /Font << /F0 ${fonts[0]} 0 R /F1 ${fonts[1]} 0 R >> >> /Contents ${body} 0 R /Annots [${refs.map((n) => n + ' 0 R').join(' ')}] >>`,
      )
    })
    objects[1] = '<< /Type /Catalog /Pages 2 0 R /Lang (en-US) >>'
    objects[2] = `<< /Type /Pages /Count ${kids.length} /Kids [${kids.map((n) => n + ' 0 R').join(' ')}] >>`
    let data = '%PDF-1.5\n%\xE2\xE3\xCF\xD3\n'
    const offsets = []
    for (let i = 1; i < objects.length; i++) {
      offsets.push(String(data.length).padStart(10, '0') + ' 00000 n \n')
      data += i + ' 0 obj\n' + objects[i] + '\nendobj\n'
    }
    data += `xref\n0 ${objects.length}\n0000000000 65535 f \n${offsets.join('')}trailer\n<< /Size ${objects.length} /Root 1 0 R /Info ${info} 0 R >>\nstartxref\n${data.length}\n%%EOF\n`
    return Uint8Array.from(data, (c) => c.charCodeAt(0))
  }
  function emblem() {
    // Translate the Mantle vector in the page template into PDF path commands.
    const paths = []
    for (const path of $('#tabArt').content.querySelectorAll('path')) {
      let x = 0,
        y = 0
      for (const item of path.getAttribute('d').matchAll(/([MLHVQZ])([\d ]*)/g)) {
        const [k, a] = [item[1], item[2].trim().split(' ').map(Number)]
        if (k === 'Z') {
          paths.push('h')
          continue
        }
        if (k === 'Q') {
          const [cx, cy, nx, ny] = a
          paths.push(
            [
              num((x + 2 * cx) / 3),
              num((y + 2 * cy) / 3),
              num((nx + 2 * cx) / 3),
              num((ny + 2 * cy) / 3),
              nx,
              ny,
              'c',
            ].join(' '),
          )
          x = nx
          y = ny
        } else {
          if (k !== 'V') x = a[0]
          if (k !== 'H') y = k === 'V' ? a[0] : a[1]
          paths.push(`${x} ${y} ${k === 'M' ? 'm' : 'l'}`)
        }
      }
      paths.push('f*')
    }
    return `q ${rgb(accent)} rg 0.237 0 0 -0.237 ${L} 813 cm ${paths.join(' ')} Q`
  }
  function sheet(kind, index, total, scale = 1) {
    const ops = [emblem()],
      links = []
    let y = 87
    const gap = (v) => (y += v * scale)
    function rule(top, x = L, end = R, color = line, weight = 0.7) {
      ops.push(`${rgb(color)} RG ${weight} w ${num(x)} ${num(H - top)} m ${num(end)} ${num(H - top)} l S`)
    }
    function label(s, x, baseline, size = 10, bold = 0, color = ink, align = 'left') {
      const xx = align === 'right' ? x - width(s, size, bold) : x
      ops.push(
        `BT /F${bold} ${num(size)} Tf ${rgb(color)} rg ${num(xx)} ${num(H - baseline)} Td ${pdfText(s)} Tj ET`,
      )
    }
    function block(s, size = 11, bold = 0, color = ink, x = L, max = B, spacing = 1.39) {
      const pt = size * scale,
        rows = wrap(s, max, pt, bold)
      for (const row of rows) {
        label(row, x, y + pt, pt, bold, color)
        y += pt * spacing
      }
    }
    function heading(s) {
      gap(13)
      block(s, 13, 1)
      gap(6)
    }
    function title(s, note) {
      block(s, 22.5, 1, ink, L, B, 1.17)
      gap(9)
      block(note, 11.5, 0, soft)
    }
    function anchor(s, url, x, top, pt = 9.6) {
      if (!url) return 0
      const href = new URL(url)
      if (!['https:', 'http:'].includes(href.protocol) || href.username || href.password) return 0
      const w = width(s, pt, 1),
        base = top + pt
      label(s, x, base, pt, 1, accent)
      rule(base + 2, x, x + w, accent, 0.45)
      links.push({ url: href.href, rect: [x - 1, H - base - 4, x + w + 1, H - top + 1] })
      return w
    }
    function actions(rows, { keepNames = false } = {}) {
      let x = L
      const seen = new Set()
      for (const [s, url] of rows) {
        // Separate guide names may legitimately share a provider's landing page.
        const key = keepNames ? s + '\n' + url : url
        if (!url || seen.has(key)) continue
        seen.add(key)
        const pt = 9.8 * scale
        if (x + width(s, pt, 1) > R) {
          x = L
          gap(16)
        }
        x += anchor(s, url, x, y, pt) + 20
      }
      if (seen.size) gap(16)
    }
    function profile(a) {
      gap(13)
      const y0 = y
      const chunk = ops.length
      const cells = finderChoices.map((k, i) => [stepLabels[i], finderField(k, a)[1][a[k]]])
      for (let i = 0; i < 4; i += 2) {
        gap(8)
        const start = y
        let end = start
        for (const j of [0, 1]) {
          const x = L + 12 + (j * B) / 2
          y = start
          block(cells[i + j][0], 9, 1, accent, x, B / 2 - 24)
          gap(1)
          block(cells[i + j][1], 10.5, 0, ink, x, B / 2 - 24, 1.26)
          end = Math.max(y, end)
        }
        y = end
      }
      gap(10)
      ops.splice(chunk, 0, `${rgb(tint)} rg ${L} ${num(H - y)} ${B} ${num(y - y0)} re f`)
    }
    function entry(head, tag) {
      gap(11)
      rule(y)
      gap(9)
      const right = width(tag, 9.7 * scale, 0)
      label(tag, R, y + 12 * scale, 9.7 * scale, 0, soft, 'right')
      block(head, 12.5, 1, ink, L, B - right - 14, 1.32)
      gap(3)
    }
    function check(s) {
      gap(4)
      ops.push(`${rgb(accent)} rg ${L} ${num(H - y - 9 * scale)} ${num(4 * scale)} ${num(4 * scale)} re f`)
      block(s, 10.6, 0, soft, L + 13, B - 13, 1.34)
    }
    label('Frontier Security Atlas', L + 37, 49, 13.3, 1, ink)
    label(kind, R, 48, 10, 1, accent, 'right')
    rule(67, L, R, accent, 1.35)
    rule(784)
    label(`Atlas data  /  ${date}`, L, 805, 9, 0, soft)
    label(`${index}  /  ${total}`, R, 805, 9.5, 1, ink, 'right')
    return {
      ops,
      links,
      block,
      rule,
      gap,
      heading,
      title,
      entry,
      actions,
      check,
      profile,
      get bottom() {
        return y
      },
    }
  }
  function page(kind, index, total, draw) {
    for (const scale of [1, 0.97, 0.94, 0.91, 0.88, 0.85, 0.82]) {
      const p = sheet(kind, index, total, scale)
      draw(p)
      if (p.bottom <= 764) return p
    }
    throw new RangeError('Page needs a shorter summary')
  }
  function save(pages, name) {
    const a = document.createElement('a')
    const blob = new Blob([buildFile(pages, name)], { type: 'application/pdf' })
    a.href = URL.createObjectURL(blob)
    a.download = `Frontier-Security-Atlas-${name.replaceAll(' ', '-')}-${reviewed}.pdf`
    document.body.append(a)
    a.click()
    a.remove()
    setTimeout(() => URL.revokeObjectURL(a.href), 30000)
  }
  // Public links must never carry login parameters, tracking IDs or local file paths.
  function atlasUrl(hash) {
    if (!['https:', 'http:'].includes(location.protocol)) return ''
    const url = new URL(location.origin)
    url.pathname = location.pathname
    url.hash = hash
    return url.href
  }
  // A portable file has no public Atlas address. Give its reader a reference
  // appropriate to the decision, without suggesting an unverified application.
  function referenceFor(section) {
    switch (section) {
      case 'platforms':
        return ['NIST guidance on evaluating AI', 'https://airc.nist.gov/airmf-resources/playbook/measure/']
      case 'weights':
        return ['Hugging Face guide to model cards and licenses', 'https://huggingface.co/docs/hub/model-cards']
      case 'models':
        return ['NIST secure development framework', 'https://csrc.nist.gov/pubs/sp/800/218/final']
      default:
        return ['NIST guidance on AI oversight', 'https://airc.nist.gov/airmf-resources/playbook/govern/']
    }
  }
  function routeLinks(d, a, extended = false) {
    const [label, url] = programAction(d, a)
    return [
      [label, url],
      ['Provider requirements', d.source],
      ['Atlas guide', atlasUrl(programHash(d, a))],
      ...(extended ? [[d.action, d.link], ...(d.other || [])] : []),
    ]
  }
  function finderPages(a) {
    const result = recommendPrograms(a)
    const matches = result.ids.map((id) => decisionPrograms[id])
    return [
      page('Program Finder', 1, 1, (p) => {
        p.title(result.title, result.note)
        p.profile(a)
        if (matches.length) {
          p.heading(matches.length === 1 ? 'Program to review' : 'Programs to review')
          for (const d of matches) {
            p.entry(d.name, d.provider)
            p.block(routeConditions(d, a), 10.9, 0, soft)
            p.gap(5)
            p.actions(routeLinks(d, a))
          }
        } else if (result.section) {
          p.heading('Next step in the Atlas')
          p.block(
            `${pages[result.section === 'partner' || result.section === 'route' ? 'access' : result.section][0]} · ${result.action}`,
            11,
            1,
            accent,
          )
          const url = atlasUrl(finderDestination(result.section, a))
          if (url) p.actions([['Open in the Atlas', url]])
          if (result.alternatives?.length) {
            p.heading('If the delivery method can change')
            const flexible = { ...a, deployment: 'any' }
            const options = result.alternatives.map((id) => {
              const d = decisionPrograms[id]
              return [d.name, atlasUrl(programHash(d, flexible)) || d.source]
            })
            p.actions(options, { keepNames: true })
          } else if (!url && !result.source) {
            p.gap(5)
            p.actions([referenceFor(result.section)])
          }
        }
        if (!matches.length && a.goal === 'pentest' && a.deployment === 'outside') {
          p.heading('What to request from each assessor')
          p.entry('Commercial proposal', 'Procurement')
          p.block(
            'Request comparable fees, delivery dates, named responsibilities and the terms for a follow-up review.',
            11,
            0,
            soft,
          )
          p.entry('Report and acceptance criteria', 'Business owner')
          p.block(
            'Ask for a sample executive report, how limitations are disclosed and who confirms closure of outstanding findings.',
            11,
            0,
            soft,
          )
        }
        p.heading('Before you proceed')
        for (const note of decisionChecks(a, result)) p.check(note)
        if (result.source) {
          p.gap(8)
          p.actions([result.source])
        }
      }),
    ]
  }
  function programPages(list, a) {
    const kind = 'Access programs'
    return [
      page(kind, 1, 2, (p) => {
        p.title(
          'Program comparison',
          'Confirm the application route and the account that will use the service. Providers make the final eligibility decision.',
        )
        for (const d of list) {
          p.entry(d.name, d.provider)
          p.block(finderRationale(d, a), 11.1)
          p.gap(5)
          p.block(routeConditions(d, a), 10.7, 0, soft)
          p.gap(5)
          p.block(d.next, 10.7, 0, soft)
          p.gap(6)
          p.actions(routeLinks(d, a, true))
        }
        p.heading('Decision timing')
        p.block(
          'No guaranteed approval time is verified for these routes. Confirm timing before committing to a pilot.',
          10.8,
          0,
          soft,
        )
      }),
      page(kind, 2, 2, (p) => {
        p.title(
          'Costs and conditions',
          'Token rates are in USD per million tokens for the named model. Confirm separate subscription, cloud and program fees with the provider.',
        )
        for (const d of list) {
          p.entry(d.name, d.provider)
          if (d.rate) {
            p.block(usageRate(d), 10.8, 1, accent)
            p.gap(4)
          }
          p.block(priceNote(d), 10.8)
          p.gap(4)
          p.block(d.client, 10.6, 0, soft)
          p.gap(4)
          p.block(d.data, 10.6, 0, soft)
          p.gap(6)
          p.actions(
            programRefs(d).filter(([key]) =>
              [
                'Provider details',
                'Model pricing',
                'Client work rules',
                'Billing and data',
                'Monitoring terms',
              ].includes(key),
            ),
          )
        }
      }),
    ]
  }
  function modelPagesFor(list, b) {
    const detail = b
      ? `${b.test} · ${benchmarkKind(b)}. ${b.limit || 'Results apply to the versions and test conditions shown.'}`
      : list.length > 1
        ? 'No shared benchmark is verified for these versions. Compare deployment, costs and eligibility before choosing a pilot.'
        : 'Review the price, delivery method and access requirements for the selected model.'
    return [
      page('Model index', 1, 1, (p) => {
        p.title('Model comparison', detail)
        if (b) {
          p.gap(6)
          const metric = b.metric + (b.unit ? ' (' + b.unit + ')' : '')
          p.block(metric + ' · ' + scoresLabel(b), 11, 1)
          p.gap(3)
          p.actions([
            [b.referenceLabel, b.website],
            ['Evaluation report', b.website === b.source ? '' : b.source],
          ])
        }
        for (const m of list) {
          p.entry(m.name, labs[m.lab])
          const rate = m.rates ? `${cost(m, 0)} input  /  ${cost(m, 1)} output` : cost(m, 0)
          p.block((b ? score(b, m.id) + ' on this test    /    ' : '') + rate, 11, 1, accent)
          p.gap(5)
          p.block(m.summary, 10.8)
          p.gap(4)
          p.block(m.requirement, 10.6, 0, soft)
          p.gap(6)
          p.actions([
            ['Model source', m.source],
            [m.license && !m.rates ? 'Model card' : (m.access || routes[m.route]).name, routeUrl(m)],
            ['Atlas guide', decisionPrograms[m.route] ? atlasUrl('access/' + m.route) : ''],
          ])
        }
        p.heading('Cost basis')
        p.block(
          'USD per million input or output tokens. Check long-context pricing, hosting, licensing and any plan fees separately. An unlisted price is unknown.',
          10.6,
          0,
          soft,
        )
      }),
    ]
  }
  return {
    finder: (a) => save(finderPages(a), a.goal === 'pentest' ? 'Assessment Brief' : 'Decision Brief'),
    programs: (list, a) => save(programPages(list, a), 'Program Comparison'),
    models: (list, b) => save(modelPagesFor(list, b), 'Model Comparison'),
  }
})()
