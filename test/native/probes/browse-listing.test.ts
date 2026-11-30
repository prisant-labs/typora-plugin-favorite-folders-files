// @vitest-environment jsdom
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

// The probe is pasted into Typora's DevTools, so it is tested as the exact text a tester copies.
const source = readFileSync(join(process.cwd(), 'test', 'native', 'probes', 'browse-listing.js'), 'utf8')

const HOME = '/Users/synthetic-user'
const OPEN = `${HOME}/Synthetic Notes`

/** A synthetic folder: what is on disk, as ls sees it. */
interface Folder { folders: string[]; files: string[]; denied?: boolean }

const disk: Record<string, Folder> = {
  [OPEN]: { folders: ['Drafts', '.git'], files: ['Alpha.md', 'Beta.markdown', 'picture.png', '.hidden.md'] },
  [HOME]: { folders: ['Synthetic Notes', 'Documents', '.config'], files: ['Readme.md'] },
  [`${HOME}/Documents`]: { folders: ['Projects'], files: ['Plan.md'] },
  '/Users': { folders: ['synthetic-user', 'Shared'], files: [] },
  '/Volumes': { folders: ['Synthetic Disk'], files: [] },
  '/': { folders: ['Users', 'Volumes', 'System'], files: [] },
}

beforeEach(() => {
  vi.useFakeTimers()
  const script = document.createElement('script')
  script.setAttribute('src', `file://${HOME}/Library/Application%20Support/abnerworks.Typora/plugins/loader.js`)
  document.head.append(script)
})
afterEach(() => {
  vi.useRealTimers(); vi.unstubAllGlobals(); vi.restoreAllMocks()
  document.head.replaceChildren(); document.body.replaceChildren()
  delete (globalThis as Record<string, unknown>).favoritesBrowseProbe
})

interface Options {
  isMac?: boolean
  open?: string
  /** What the bridge answers for a folder; `undefined` means it never answers. */
  bridge?: (folder: string, entry: Folder | undefined) => unknown
  files?: Record<string, Folder>
}

/** Typora's file-tree node for a synthetic folder, shaped as Core's fs.darwin.ts reads it. */
function node(folder: string, entry: Folder) {
  return {
    name: folder.split('/').pop() || '/', path: folder,
    subdir: entry.folders.map(name => ({ name, path: `${folder}/${name}`, subdir: [], content: [] })),
    content: entry.files.map(name => ({ name, path: `${folder}/${name}`, isFile: true, lastModified: 1 })),
  }
}

function mac(options: Options = {}) {
  const files = options.files ?? disk
  const answer = options.bridge ?? ((folder: string, entry: Folder | undefined) => entry ? node(folder, entry) : null)
  const callHandler = vi.fn((name: string, arg: unknown, callback: (value: unknown) => void) => {
    if (name === 'library.listDocsUnder') {
      const folder = arg as string
      const value = answer(folder, files[folder])
      if (value !== undefined) setTimeout(() => callback(value), 10)
    }
    if (name === 'controller.runCommand') {
      const { args } = arg as { args: string }
      const quoted = /^\/bin\/ls -1pL '(.*)'$/.exec(args)
      const folder = quoted ? quoted[1].replace(/'\\''/g, '\'') : ''
      const entry = files[folder]
      setTimeout(() => callback(!entry ? [false, '', 'ls: No such file or directory']
        : entry.denied ? [false, '', 'ls: Operation not permitted']
          : [true, [...entry.folders.map(name => `${name}/`), ...entry.files].join('\n'), '']), 20)
    }
  })
  vi.stubGlobal('File', { isMac: options.isMac ?? true, getMountFolder: () => options.open ?? OPEN })
  vi.stubGlobal('bridge', { callHandler })
  return { callHandler }
}

async function run() {
  const log = vi.spyOn(console, 'log').mockImplementation(() => {})
  expect((0, eval)(source)).toBeUndefined()
  await vi.advanceTimersByTimeAsync(400000)
  const report = log.mock.calls.map(call => String(call[0])).find(text => text.startsWith('Favorites Browse listing probe\n')) ?? ''
  return { report }
}

const calls = (mock: ReturnType<typeof vi.fn>, name: string) => mock.mock.calls.filter(call => call[0] === name)

describe('macOS Browse listing probe', () => {
  it('passes when the bridge lists what Browse shows, and prints no paths or names', async () => {
    const t = mac()
    const { report } = await run()
    expect(report).toContain('open folder (is the open folder)')
    expect(report).toContain('home (outside the open folder)')
    expect(report).toContain('compare: same 1 folder(s) and 2 Markdown file(s) as Browse shows')
    expect(report).toContain('bridge: hidden folders 1, Markdown files 3, other files 1')
    expect(report).toContain('The bridge listing matched Browse\'s ls for: open folder, home, Documents, Volumes, root.')
    expect(report).toContain('RESULT: PASS')
    for (const secret of ['synthetic', 'Synthetic', 'Alpha', 'Drafts', 'Documents/', '.md', 'Users']) expect(report).not.toContain(secret)
    // The parent of the open folder is home, so it is listed once.
    expect(report).toContain('parent of the open folder: same folder as home, skipped')
    expect(calls(t.callHandler, 'controller.runCommand')).toHaveLength(5)
  })

  it('fails when the bridge lists nothing outside the open folder', async () => {
    mac({ bridge: (folder, entry) => folder === OPEN && entry ? node(folder, entry) : null })
    const { report } = await run()
    expect(report).toContain('bridge: answered after 10 ms with null, not a folder node')
    expect(report).toContain('- The bridge gave no folder listing for home, which ls could read.')
    expect(report).toContain('RESULT: FAIL')
  })

  it('fails and counts the difference when the bridge leaves out a folder', async () => {
    mac({ bridge: (folder, entry) => entry ? node(folder, folder === HOME ? { ...entry, folders: entry.folders.filter(name => name !== 'Documents') } : entry) : null })
    const { report } = await run()
    expect(report).toContain('compare: differs; 1 folders only ls lists')
    expect(report).toContain('- For home, the bridge and ls list different entries.')
    expect(report).toContain('RESULT: FAIL')
  })

  it('reports a folder ls may not read without failing the run', async () => {
    mac({ files: { ...disk, [`${HOME}/Documents`]: { folders: [], files: [], denied: true } } })
    const { report } = await run()
    expect(report).toContain('ls: answered after 20 ms: no access')
    expect(report).toContain('compare: ls could not read it (no access); the bridge listed 0 folder(s) and 0 Markdown file(s)')
    expect(report).toContain('RESULT: PASS')
  })

  it('reports a bridge that never answers, and still finishes', async () => {
    mac({ bridge: () => undefined })
    const { report } = await run()
    expect(report).toContain('bridge: no answer after 5 s')
    expect(report).toContain('RESULT: FAIL')
    expect(globalThis).not.toHaveProperty('favoritesBrowseProbe')
  })

  it('quotes a folder with an apostrophe for ls, as Browse does', async () => {
    const open = `${HOME}/It's here`
    const t = mac({ open, files: { ...disk, [open]: { folders: [], files: ['Note.md'] } } })
    const { report } = await run()
    expect(calls(t.callHandler, 'controller.runCommand')[0][1]).toEqual({ cwd: '/', args: `/bin/ls -1pL '${HOME}/It'\\''s here'` })
    expect(report).toContain('compare: same 0 folder(s) and 1 Markdown file(s) as Browse shows')
  })

  it('runs only on macOS and calls nothing elsewhere', async () => {
    const t = mac({ isMac: false })
    const { report } = await run()
    expect(report).toContain('- This probe runs only in Typora on macOS.')
    expect(t.callHandler).not.toHaveBeenCalled()
  })
})
