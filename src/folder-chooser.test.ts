import { describe, expect, it, vi } from 'vitest'
import { chosenPath, folderChooser, markdownFileChooser } from './folder-chooser'

describe('Markdown file chooser', () => {
  const extensions = ['md', 'markdown', 'mdown', 'mkd', 'mkdn', 'mdwn', 'rmd', 'qmd']

  it('asks Typora for one Markdown file on Windows, without adding it to the Recent list', async () => {
    const invoke = vi.fn(async () => ({ canceled: false, filePaths: ['D:\\Notes\\Plan.md'] }))
    const choose = markdownFileChooser('win32', { windows: () => ({ invoke }) })!
    await expect(choose('C:/Example/Notes')).resolves.toBe('D:\\Notes\\Plan.md')
    expect(invoke).toHaveBeenCalledWith('dialog.showOpenDialog', {
      title: 'Choose a Markdown file for Favorites', defaultPath: 'C:\\Example\\Notes',
      filters: [{ name: 'Markdown', extensions }], properties: ['openFile', 'dontAddToRecent'], buttonLabel: 'Choose',
    })
  })

  it('asks Typora for a file on macOS, as Typora asks for one, and reads a path or a file URL', async () => {
    const replies: unknown[] = ['/Example/Plan.md', 'file:///Volumes/Travel%20Drive/Plan.md', null]
    const callHandler = vi.fn((_name: string, _data: unknown, callback: (result: unknown) => void) => callback(replies.shift()))
    const choose = markdownFileChooser('darwin', { mac: () => ({ callHandler }) })!
    await expect(choose('/Example')).resolves.toBe('/Example/Plan.md')
    expect(callHandler).toHaveBeenCalledWith('path.selectFolderOrFile', { dir: false, defaultPath: '/Example', filters: [extensions] }, expect.any(Function))
    await expect(choose()).resolves.toBe('/Volumes/Travel Drive/Plan.md')
    await expect(choose()).resolves.toBeUndefined()
  })

  it('keeps # ? and % in a macOS file reply, and a Windows path as it is', async () => {
    const replies: unknown[] = ['file:///Volumes/Travel Drive/Notes?.md', 'file:///Notes/100% Plan.md']
    const callHandler = vi.fn((_name: string, _data: unknown, callback: (result: unknown) => void) => callback(replies.shift()))
    const choose = markdownFileChooser('darwin', { mac: () => ({ callHandler }) })!
    await expect(choose()).resolves.toBe('/Volumes/Travel Drive/Notes?.md')
    await expect(choose()).resolves.toBe('/Notes/100% Plan.md')
    const windows = markdownFileChooser('win32', { windows: () => ({ invoke: async () => ({ filePaths: ['D:\\Notes\\100% Plan.md'] }) }) })!
    await expect(windows()).resolves.toBe('D:\\Notes\\100% Plan.md')
  })

  it('is absent without a dialog bridge, and treats a cancelled Windows dialog as no choice', async () => {
    expect(markdownFileChooser('win32', { windows: () => undefined })).toBeUndefined()
    expect(markdownFileChooser('darwin', { mac: () => undefined })).toBeUndefined()
    expect(markdownFileChooser('linux', { windows: () => ({ invoke: vi.fn() }) })).toBeUndefined()
    const choose = markdownFileChooser('win32', { windows: () => ({ invoke: async () => ({ canceled: true, filePaths: [] }) }) })!
    await expect(choose()).resolves.toBeUndefined()
  })
})

describe('folder chooser', () => {
  it('titles the Windows dialog for what the folder is for', async () => {
    const invoke = vi.fn(async () => ({ filePaths: [] }))
    await folderChooser('win32', { windows: () => ({ invoke }) })!(undefined, 'Choose a folder for Favorites')
    expect(invoke).toHaveBeenCalledWith('dialog.showOpenDialog', expect.objectContaining({ title: 'Choose a folder for Favorites' }))
  })

  it('asks Typora for one folder on Windows, without adding it to the Recent list', async () => {
    const invoke = vi.fn(async () => ({ canceled: false, filePaths: ['D:\\Notes\\Archive'] }))
    const choose = folderChooser('win32', { windows: () => ({ invoke }) })!
    await expect(choose('C:/Example/Notes')).resolves.toBe('D:\\Notes\\Archive')
    expect(invoke).toHaveBeenCalledWith('dialog.showOpenDialog', {
      title: 'Choose a folder for Browse', defaultPath: 'C:\\Example\\Notes',
      properties: ['openDirectory', 'dontAddToRecent'], buttonLabel: 'Choose',
    })
  })

  it('treats a cancelled or empty Windows dialog as no choice', async () => {
    for (const result of [{ canceled: true, filePaths: [] }, { filePaths: [''] }, undefined, { filePaths: 'D:\\Notes' }]) {
      const choose = folderChooser('win32', { windows: () => ({ invoke: async () => result }) })!
      await expect(choose()).resolves.toBeUndefined()
    }
  })

  it('asks Typora for a folder on macOS and reads a path or a file URL', async () => {
    const replies: unknown[] = ['/Example/It\'s here', 'file:///Volumes/Travel%20Drive/', '', null]
    const callHandler = vi.fn((_name: string, _data: unknown, callback: (result: unknown) => void) => callback(replies.shift()))
    const choose = folderChooser('darwin', { mac: () => ({ callHandler }) })!
    await expect(choose('/Example')).resolves.toBe('/Example/It\'s here')
    expect(callHandler).toHaveBeenCalledWith('path.selectFolderOrFile', { dir: true, defaultPath: '/Example' }, expect.any(Function))
    await expect(choose()).resolves.toBe('/Volumes/Travel Drive/')
    await expect(choose()).resolves.toBeUndefined()
    await expect(choose()).resolves.toBeUndefined()
  })

  it('keeps # ? and % in a macOS folder reply, and a Windows path as it is', async () => {
    const replies: unknown[] = ['file:///Projects/Atlas #2/', 'file:///Notes/Plan%zz/', '/Projects/Atlas #2/']
    const callHandler = vi.fn((_name: string, _data: unknown, callback: (result: unknown) => void) => callback(replies.shift()))
    const choose = folderChooser('darwin', { mac: () => ({ callHandler }) })!
    await expect(choose()).resolves.toBe('/Projects/Atlas #2/')
    await expect(choose()).resolves.toBe('/Notes/Plan%zz/')
    await expect(choose()).resolves.toBe('/Projects/Atlas #2/')
    const windows = folderChooser('win32', { windows: () => ({ invoke: async () => ({ filePaths: ['D:\\Projects\\Atlas #2\\100%25 Plan'] }) }) })!
    await expect(windows()).resolves.toBe('D:\\Projects\\Atlas #2\\100%25 Plan')
  })

  it('is absent when the Typora window has no dialog bridge, and fails when the bridge throws', async () => {
    expect(folderChooser('win32', { windows: () => undefined })).toBeUndefined()
    expect(folderChooser('darwin', { mac: () => undefined })).toBeUndefined()
    expect(folderChooser('linux', { windows: () => ({ invoke: vi.fn() }) })).toBeUndefined()
    const choose = folderChooser('darwin', { mac: () => ({ callHandler: () => { throw new Error('bridge gone') } }) })!
    await expect(choose()).rejects.toThrow('bridge gone')
  })
})

describe('chosenPath', () => {
  type Row = [unknown, string | undefined]

  it('returns a reply that is not a file URL unchanged, and never decodes it', () => {
    const rows: Row[] = [
      ['/Example/Plan.md', '/Example/Plan.md'],
      ["/Example/It's here", "/Example/It's here"],
      ['/Projects/Atlas #2/', '/Projects/Atlas #2/'],
      ['/Volumes/Travel Drive/Notes?.md', '/Volumes/Travel Drive/Notes?.md'],
      ['/Notes/100% Plan.md', '/Notes/100% Plan.md'],
      ['/Notes/100%25 Plan.md', '/Notes/100%25 Plan.md'],
      ['D:\\Notes\\Atlas #2\\100% Plan.md', 'D:\\Notes\\Atlas #2\\100% Plan.md'],
      ['D:\\Notes\\100%25.md', 'D:\\Notes\\100%25.md'],
    ]
    for (const [input, expected] of rows) expect(chosenPath(input), String(input)).toBe(expected)
  })

  it('reads the path inside a file URL, whether or not the URL is percent-encoded', () => {
    const rows: Row[] = [
      // Encoded replies.
      ['file:///Volumes/Travel%20Drive/Plan.md', '/Volumes/Travel Drive/Plan.md'],
      ['file:///Volumes/Travel%20Drive/', '/Volumes/Travel Drive/'],
      ['file:///Projects/Atlas%20%232/', '/Projects/Atlas #2/'],
      ['file:///Volumes/Travel%20Drive/Notes%3F.md', '/Volumes/Travel Drive/Notes?.md'],
      ['file:///Notes/100%25%20Plan.md', '/Notes/100% Plan.md'],
      ['file:///Caf%C3%A9/', '/Café/'],
      ['file://localhost/Volumes/Travel%20Drive/', '/Volumes/Travel Drive/'],
      ['file:///', '/'],
      // Unencoded replies: the name is kept whole.
      ['file:///Projects/Atlas #2/', '/Projects/Atlas #2/'],
      ['file:///Projects/Atlas#2/', '/Projects/Atlas#2/'],
      ['file:///Volumes/Travel Drive/Notes?.md', '/Volumes/Travel Drive/Notes?.md'],
      ['file:///Notes/100% Plan.md', '/Notes/100% Plan.md'],
      ['file:///Notes/100%20 Plan.md', '/Notes/100%20 Plan.md'],
      ['file:///Café/100%20.md', '/Café/100%20.md'],
      // Spaces escaped but # and ? left raw, as encodeURI does.
      ['file:///Projects/Atlas%20#2/', '/Projects/Atlas #2/'],
      ['file:///Volumes/Travel%20Drive/Notes?.md', '/Volumes/Travel Drive/Notes?.md'],
      // A bare % or a malformed escape stays as written.
      ['file:///Notes/100%', '/Notes/100%'],
      ['file:///Notes/100%Plan.md', '/Notes/100%Plan.md'],
      ['file:///Notes/Plan%zz.md', '/Notes/Plan%zz.md'],
      ['file:///Notes/Bad%E0%A4.md', '/Notes/Bad%E0%A4.md'],
      ['file:///Notes/Mix%20%E0%A4', '/Notes/Mix %E0%A4'],
      ['file:///Notes/Mix%E0%A4%20x', '/Notes/Mix%E0%A4 x'],
      ['file:///Notes/Caf%C3%A9%E0%A4', '/Notes/Café%E0%A4'],
      ['file:///Notes/%C0%AF.md', '/Notes/%C0%AF.md'],
      // The scheme and the host are not case sensitive.
      ['FILE:///Example/Plan.md', '/Example/Plan.md'],
      ['FILE://LocalHost/Example/', '/Example/'],
      // Known ambiguity, pinned so that any change to it is deliberate. This is wrong only when the
      // name is literally 100%20Plan.md and Typora sent the URL unencoded.
      ['file:///Notes/100%20Plan.md', '/Notes/100 Plan.md'],
    ]
    for (const [input, expected] of rows) expect(chosenPath(input), String(input)).toBe(expected)
  })

  it('treats a cancel, a foreign host, a missing path and a NUL as no choice', () => {
    const rows: Row[] = [
      ['', undefined], [null, undefined], [undefined, undefined], [42, undefined], [{}, undefined],
      ['file://server/share/Plan.md', undefined],
      ['file://localhost', undefined],
      ['file://', undefined],
      ['file:///a%00b', undefined],
    ]
    for (const [input, expected] of rows) expect(chosenPath(input), String(input)).toBe(expected)
  })
})
