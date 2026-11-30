// Favorites: macOS Browse listing probe. Paste this whole file into Typora's DevTools console on a Mac.
// It asks Typora's file-tree call, library.listDocsUnder, to list a few folders without a shell, and
// compares each answer with the quoted /bin/ls that Browse runs today. Typora asks before each ls: click
// Run Command. The report holds labels, counts, key names and timings: never paths or names.
// Set COMPARE to false to skip the ls side; the report then cannot say whether the lists match.
void (async () => {
  const COMPARE = true
  const host = globalThis, WAIT = 5000, LS_WAIT = 60000, TIMEOUT = Symbol('timeout')
  if (host.favoritesBrowseProbe) { console.log('Favorites Browse probe is already running. Wait for its report.'); return }
  host.favoritesBrowseProbe = true
  const lines = [], problems = [], matched = []
  const say = text => { lines.push(text) }
  const typora = host.File || {}, bridge = host.bridge
  const markdown = name => /\.(?:md|markdown|mdown|mkd|mkdn|mdwn|rmd|qmd)$/i.test(name)
  const hidden = name => name.startsWith('.')
  const quote = text => `'${text.replace(/'/g, `'\\''`)}'`
  const wait = (promise, ms) => Promise.race([promise, new Promise(resolve => setTimeout(() => resolve(TIMEOUT), ms))])
  const keysOf = list => [...new Set(list.flatMap(entry => entry && typeof entry === 'object' ? Object.keys(entry) : [`(${typeof entry})`]))].sort().join(' ') || 'none'
  const pathKinds = list => [...new Set(list.map(entry => entry && typeof entry.path === 'string' ? (entry.path.startsWith('/') ? 'absolute' : 'relative') : 'none'))].join(', ') || 'none'
  const treeNodes = () => document.querySelectorAll('#file-library-tree .file-library-node').length

  say('Favorites Browse listing probe')
  say(`Typora: isMac=${Boolean(typora.isMac)}, bridge.callHandler=${typeof (bridge && bridge.callHandler)}, compare with ls=${COMPARE}`)
  try {
    if (!typora.isMac) problems.push('This probe runs only in Typora on macOS.')
    else if (!bridge || typeof bridge.callHandler !== 'function') problems.push('Typora\'s macOS bridge is missing.')
    else await probe()
  } catch (error) {
    // The name only: a message could contain a path.
    problems.push(`The probe stopped with ${(error && error.name) || 'an error'}.`)
  } finally {
    delete host.favoritesBrowseProbe
  }
  say('')
  if (matched.length) say(`The bridge listing matched Browse's ls for: ${matched.join(', ')}.`)
  if (problems.length) { say('RESULT: FAIL'); for (const problem of problems) say(`- ${problem}`) }
  else say(COMPARE ? 'RESULT: PASS. The bridge listing matched Browse\'s ls for every folder ls could read.' : 'RESULT: PASS. The bridge answered for every folder; nothing was compared with ls.')
  show(lines.join('\n'))

  async function probe() {
    const open = typeof typora.getMountFolder === 'function' ? typora.getMountFolder() : undefined
    const home = homeFolder()
    const parent = open && open !== '/' ? open.replace(/\/+$/, '').replace(/\/[^/]+$/, '') || '/' : undefined
    const targets = [
      ['open folder', open], ['home', home], ['Documents', home && `${home}/Documents`],
      ['parent of the open folder', parent], ['Volumes', '/Volumes'], ['root', '/'],
    ]
    const seen = new Map()
    const treeBefore = treeNodes()
    say(`Open folder known: ${Boolean(open)}. Home known: ${Boolean(home)}.`)
    for (const [label, folder] of targets) {
      say('')
      if (!folder) { say(`${label}: skipped, its path is unknown`); continue }
      if (seen.has(folder)) { say(`${label}: same folder as ${seen.get(folder)}, skipped`); continue }
      seen.set(folder, label)
      const relation = !open ? 'open folder unknown' : folder === open ? 'is the open folder' : folder.startsWith(`${open.replace(/\/+$/, '')}/`) ? 'inside the open folder' : 'outside the open folder'
      say(`${label} (${relation})`)
      const viaBridge = await listByBridge(folder)
      const viaLs = COMPARE ? await listByLs(folder) : undefined
      compare(label, viaBridge, viaLs)
    }
    say('')
    say(`Typora's file tree nodes before and after: ${treeBefore} and ${treeNodes()}. Open folder unchanged: ${!open || typora.getMountFolder() === open}.`)
    if (open && typora.getMountFolder() !== open) problems.push('The open folder changed while the probe ran.')
  }

  /** The same lookup Community Plugin Core uses on macOS: its loader script's file URL names the home folder. */
  function homeFolder() {
    const script = document.querySelector('script[src^="file:///Users/"]')
    const match = script && /^file:\/\/(\/Users\/[^/]+)\//.exec(script.getAttribute('src') || '')
    return match ? decodeURIComponent(match[1]) : undefined
  }

  async function listByBridge(folder) {
    const started = Date.now()
    let answer
    try {
      answer = await wait(new Promise(resolve => bridge.callHandler('library.listDocsUnder', folder, resolve)), WAIT)
    } catch (error) {
      say(`  bridge: threw ${(error && error.name) || 'an error'}`)
      return undefined
    }
    if (answer === TIMEOUT) { say(`  bridge: no answer after ${WAIT / 1000} s`); return undefined }
    const ms = Date.now() - started
    if (!answer || typeof answer !== 'object') { say(`  bridge: answered after ${ms} ms with ${answer === null ? 'null' : typeof answer}, not a folder node`); return undefined }
    const subdir = Array.isArray(answer.subdir) ? answer.subdir : undefined
    const content = Array.isArray(answer.content) ? answer.content : undefined
    say(`  bridge: answered after ${ms} ms; node keys: ${Object.keys(answer).sort().join(' ') || 'none'}`)
    if (!subdir || !content) { say(`  bridge: subdir is ${subdir ? 'a list' : 'missing'}, content is ${content ? 'a list' : 'missing'}`); return undefined }
    const nested = subdir.filter(entry => entry && ((Array.isArray(entry.subdir) && entry.subdir.length) || (Array.isArray(entry.content) && entry.content.length))).length
    say(`  bridge: subdir ${subdir.length} item(s), keys: ${keysOf(subdir)}, paths: ${pathKinds(subdir)}`)
    say(`  bridge: content ${content.length} item(s), keys: ${keysOf(content)}, paths: ${pathKinds(content)}`)
    say(`  bridge: subfolders that already carry their own entries: ${nested}`)
    const named = list => list.map(entry => entry && typeof entry.name === 'string' ? entry.name : undefined).filter(name => name !== undefined)
    const folders = named(subdir), files = named(content.filter(entry => entry && entry.isFile !== false))
    say(`  bridge: hidden folders ${folders.filter(hidden).length}, Markdown files ${files.filter(markdown).length}, other files ${files.filter(name => !markdown(name)).length}`)
    return { folders: new Set(folders.filter(name => !hidden(name))), files: new Set(files.filter(name => !hidden(name) && markdown(name))) }
  }

  /** Browse's own macOS listing, as src/browse-fs.ts runs it. */
  async function listByLs(folder) {
    const started = Date.now()
    let answer
    try {
      answer = await wait(new Promise(resolve => bridge.callHandler('controller.runCommand', { cwd: '/', args: `/bin/ls -1pL ${quote(folder)}` }, resolve)), LS_WAIT)
    } catch (error) {
      say(`  ls: threw ${(error && error.name) || 'an error'}`)
      return undefined
    }
    if (answer === TIMEOUT) { say(`  ls: no answer after ${LS_WAIT / 1000} s`); return undefined }
    const [ok, out, error] = Array.isArray(answer) ? answer : []
    const text = typeof out === 'string' ? out : '', reason = typeof error === 'string' ? error : ''
    if (!ok && !text.trim()) {
      const why = /Permission denied|Operation not permitted/i.test(reason) ? 'no access' : /No such file|Not a directory/i.test(reason) ? 'missing' : 'failed or cancelled'
      say(`  ls: answered after ${Date.now() - started} ms: ${why}`)
      return { unreadable: why }
    }
    const rows = text.split('\n').filter(line => line && line !== '/')
    const folders = rows.filter(line => line.endsWith('/')).map(line => line.slice(0, -1))
    const files = rows.filter(line => !line.endsWith('/'))
    say(`  ls: answered after ${Date.now() - started} ms; folders ${folders.length}, Markdown files ${files.filter(markdown).length}, other files ${files.filter(name => !markdown(name)).length}`)
    return { folders: new Set(folders.filter(name => !hidden(name))), files: new Set(files.filter(name => !hidden(name) && markdown(name))) }
  }

  function compare(label, viaBridge, viaLs) {
    if (!COMPARE) {
      if (!viaBridge) problems.push(`The bridge gave no folder listing for ${label}.`)
      return
    }
    if (!viaLs) { problems.push(`ls gave no answer for ${label}, so nothing was compared.`); return }
    if (viaLs.unreadable) {
      say(`  compare: ls could not read it (${viaLs.unreadable}); the bridge ${viaBridge ? `listed ${viaBridge.folders.size} folder(s) and ${viaBridge.files.size} Markdown file(s)` : 'gave no listing'}`)
      return
    }
    if (!viaBridge) { problems.push(`The bridge gave no folder listing for ${label}, which ls could read.`); return }
    const only = (first, second) => [...first].filter(name => !second.has(name)).length
    const diff = [
      ['folders only the bridge lists', only(viaBridge.folders, viaLs.folders)], ['folders only ls lists', only(viaLs.folders, viaBridge.folders)],
      ['Markdown files only the bridge lists', only(viaBridge.files, viaLs.files)], ['Markdown files only ls lists', only(viaLs.files, viaBridge.files)],
    ].filter(([, count]) => count)
    if (!diff.length) { say(`  compare: same ${viaLs.folders.size} folder(s) and ${viaLs.files.size} Markdown file(s) as Browse shows`); matched.push(label); return }
    say(`  compare: differs; ${diff.map(([what, count]) => `${count} ${what}`).join(', ')}`)
    problems.push(`For ${label}, the bridge and ls list different entries.`)
  }

  function show(text) {
    console.log(text)
    try {
      const previous = document.querySelector('[data-favorites-probe]')
      if (previous) previous.remove()
      const box = document.createElement('div')
      box.dataset.favoritesProbe = ''
      box.style.cssText = 'position:fixed;top:8%;left:8%;right:8%;z-index:2147483647;background:#fff;color:#111;border:1px solid #888;border-radius:8px;padding:12px;box-shadow:0 8px 32px rgba(0,0,0,.35);font:13px/1.4 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif'
      const title = document.createElement('div')
      title.textContent = 'Favorites Browse probe. The report holds no paths or names.'
      title.style.cssText = 'font-weight:600;margin-bottom:8px'
      const area = document.createElement('textarea')
      area.readOnly = true; area.value = text
      area.style.cssText = 'display:block;width:100%;height:55vh;box-sizing:border-box;background:#fff;color:#111;font:12px/1.4 ui-monospace,Menlo,Consolas,monospace'
      const row = document.createElement('div')
      row.style.cssText = 'display:flex;gap:8px;margin-top:8px'
      const copy = document.createElement('button'), close = document.createElement('button')
      copy.type = 'button'; copy.textContent = 'Copy report'
      close.type = 'button'; close.textContent = 'Close'
      copy.addEventListener('click', () => {
        area.focus(); area.select()
        let copied = false
        try { copied = document.execCommand('copy') } catch (error) { copied = false }
        copy.textContent = copied ? 'Copied' : 'Press Cmd+C to copy'
      })
      close.addEventListener('click', () => box.remove())
      row.append(copy, close); box.append(title, area, row); document.body.append(box)
      area.focus(); area.select()
    } catch (error) { /* The console copy above is enough. */ }
  }
})()
