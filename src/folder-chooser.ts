import type { Platform } from './model'

/** Asks for one folder with Typora's own dialog. Resolves to undefined when the dialog is cancelled. */
export type FolderChooser = (defaultPath?: string, title?: string) => Promise<string | undefined>
/** Asks for one Markdown file with Typora's own dialog. Resolves to undefined when the dialog is cancelled. */
export type FileChooser = (defaultPath?: string) => Promise<string | undefined>
export interface WindowsDialogBridge { invoke(command: string, ...args: unknown[]): unknown }
export interface MacDialogBridge { callHandler(name: string, data: unknown, callback: (result: unknown) => void): void }

const FILE_URL = /^file:\/\//i
/** One UTF-8 character written as %XX escapes: a byte below 0x80, or a lead byte and its continuation bytes. */
const ESCAPED_CHARACTER = /%[0-7][0-9a-f]|%[c-d][0-9a-f]%[89ab][0-9a-f]|%e[0-9a-f](?:%[89ab][0-9a-f]){2}|%f[0-7](?:%[89ab][0-9a-f]){3}/gi
/** A percent-encoded URL holds only printable ASCII, and every % in it starts an escape. */
const NOT_ENCODED = /[^\x21-\x7e]|%(?![0-9a-f]{2})/i

/** Decodes one escaped character; one that is not valid UTF-8 stays as written, so a pick is never lost. */
function decodeEscape(escape: string): string {
  try { return decodeURIComponent(escape) } catch { return escape }
}

/**
 * The path inside a file URL, read by hand: `new URL` ends a path at `#` or `?` and throws on a bare `%`.
 * Only an empty or `localhost` host is local; any other host, or no path, is no choice. Text that cannot
 * be an encoded URL (a space, a non-ASCII character, or a `%` without two hex digits) is used as written.
 * Raw `#` and `?` do not count, because `encodeURI` leaves them raw while it escapes spaces.
 */
function filePathFromUrl(url: string): string | undefined {
  const rest = url.replace(FILE_URL, '')
  const slash = rest.indexOf('/')
  if (slash < 0) return undefined
  const host = rest.slice(0, slash).toLowerCase()
  if (host && host !== 'localhost') return undefined
  const path = rest.slice(slash)
  const text = NOT_ENCODED.test(path) ? path : path.replace(ESCAPED_CHARACTER, decodeEscape)
  return text.includes('\0') ? undefined : text
}

/** A Windows or macOS path stays exactly as it is; a file URL from the macOS dialog becomes a path; anything empty is a cancel. */
export function chosenPath(value: unknown): string | undefined {
  if (typeof value !== 'string' || !value) return undefined
  return FILE_URL.test(value) ? filePathFromUrl(value) : value
}

/**
 * Typora's folder dialog, as Typora itself calls it. Core 2.10.21 has none to offer. Windows: the
 * Electron dialog behind Typora's own "Select Container Folder". macOS: the handler behind its export
 * folder choice; `controller.selectFolder` would switch the folder Typora has open instead.
 */
export function folderChooser(platform: Platform, bridges: { windows?: () => WindowsDialogBridge | undefined; mac?: () => MacDialogBridge | undefined }): FolderChooser | undefined {
  if (platform === 'win32' && bridges.windows?.()) {
    return async (defaultPath, title = 'Choose a folder for Browse') => {
      const result = await bridges.windows!()!.invoke('dialog.showOpenDialog', {
        title, defaultPath: defaultPath?.replace(/\//g, '\\'),
        // Choosing a folder here is not opening it, so it stays out of the Windows Recent list.
        properties: ['openDirectory', 'dontAddToRecent'], buttonLabel: 'Choose',
      }) as { filePaths?: unknown } | undefined
      return Array.isArray(result?.filePaths) ? chosenPath(result.filePaths[0]) : undefined
    }
  }
  if (platform === 'darwin' && bridges.mac?.()) {
    return defaultPath => new Promise((resolve, reject) => {
      try { bridges.mac!()!.callHandler('path.selectFolderOrFile', { dir: true, defaultPath }, result => resolve(chosenPath(result))) } catch (error) { reject(error) }
    })
  }
  return undefined
}

/** The extensions `isMarkdown` accepts, for the dialog's filter. */
const MARKDOWN_EXTENSIONS = ['md', 'markdown', 'mdown', 'mkd', 'mkdn', 'mdwn', 'rmd', 'qmd']

/** Typora's file dialog, with the arguments its own file picker passes on each platform. */
export function markdownFileChooser(platform: Platform, bridges: { windows?: () => WindowsDialogBridge | undefined; mac?: () => MacDialogBridge | undefined }): FileChooser | undefined {
  if (platform === 'win32' && bridges.windows?.()) {
    return async defaultPath => {
      const result = await bridges.windows!()!.invoke('dialog.showOpenDialog', {
        title: 'Choose a Markdown file for Favorites', defaultPath: defaultPath?.replace(/\//g, '\\'),
        filters: [{ name: 'Markdown', extensions: MARKDOWN_EXTENSIONS }],
        // Choosing a file here is not opening it, so it stays out of the Windows Recent list.
        properties: ['openFile', 'dontAddToRecent'], buttonLabel: 'Choose',
      }) as { filePaths?: unknown } | undefined
      return Array.isArray(result?.filePaths) ? chosenPath(result.filePaths[0]) : undefined
    }
  }
  if (platform === 'darwin' && bridges.mac?.()) {
    return defaultPath => new Promise((resolve, reject) => {
      try { bridges.mac!()!.callHandler('path.selectFolderOrFile', { dir: false, defaultPath, filters: [MARKDOWN_EXTENSIONS] }, result => resolve(chosenPath(result))) } catch (error) { reject(error) }
    })
  }
  return undefined
}
