import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'

import { describe, expect, it } from 'vitest'

import { findBrowser, screenshots } from './screenshots.mjs'

const root = resolve(import.meta.dirname, '..')

describe('README screenshots', () => {
  it('captures exactly the images the README shows, and each one exists', () => {
    const referenced = [...readFileSync(resolve(root, 'README.md'), 'utf8').matchAll(/docs\/images\/([a-z-]+)\.png/g)].map(match => match[1])
    expect([...new Set(referenced)].sort()).toEqual(screenshots.map(shot => shot.name).sort())
    for (const name of referenced) expect(existsSync(resolve(root, 'docs', 'images', `${name}.png`)), name).toBe(true)
  })

  it('refuses to capture a settings page that overflows its dialog', () => {
    const settings = screenshots.find(shot => shot.name === 'settings')!
    expect(settings.viewport?.height).toBeGreaterThan(1100)
    expect(settings.clip).toContain('scrollHeight > main.clientHeight')
    expect(settings.clip).toContain('throw new Error')
  })

  it('prefers an explicit browser, then a known installation', () => {
    expect(findBrowser({ env: { SCREENSHOT_BROWSER: 'custom-browser' }, platform: 'win32', exists: () => false })).toBe('custom-browser')
    const chrome = findBrowser({ env: {}, platform: 'win32', exists: path => path.includes('Chrome') })
    expect(chrome).toMatch(/chrome\.exe$/)
    expect(findBrowser({ env: {}, platform: 'linux', exists: () => false })).toBeUndefined()
  })

  it('never picks Microsoft Edge, even when it is the only browser installed', () => {
    for (const platform of ['win32', 'darwin', 'linux']) {
      expect(findBrowser({ env: {}, platform, exists: path => /edge/i.test(path) }), platform).toBeUndefined()
      const probed: string[] = []
      findBrowser({ env: {}, platform, exists: path => { probed.push(path); return false } })
      expect(probed.length, platform).toBeGreaterThan(0)
      expect(probed.filter(path => /edge/i.test(path)), platform).toEqual([])
    }
    expect(() => findBrowser({ env: { SCREENSHOT_BROWSER: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe' }, platform: 'win32', exists: () => true })).toThrow(/never starts/)
  })
})
