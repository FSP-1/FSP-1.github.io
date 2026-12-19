import { describe, expect, it } from 'vitest'
import { commands, cvPath, filterProjects, locales, projectData, readPreference, savePreference, terminalOutput } from '../src/domain'

describe('portfolio content', () => {
  it('keeps the catalog aligned in both languages', () => {
    expect(locales.es.projects.items).toHaveLength(projectData.length)
    expect(locales.en.projects.items).toHaveLength(projectData.length)
    expect(locales.es.lab.commands).toHaveLength(commands.length)
    expect(locales.en.lab.commands).toHaveLength(commands.length)
    expect(cvPath('es')).toMatch(/-ES\.pdf$/)
    expect(cvPath('en')).toMatch(/-EN\.pdf$/)
  })

  it('combines the category and technology filters', () => {
    expect(filterProjects(-1, '')).toEqual(projectData)
    expect(filterProjects(3, 'Flutter').map(project => project.id)).toEqual(['daymark', 'onlytwo'])
    expect(filterProjects(3, 'Ansible')).toEqual([])
  })

  it('persists valid preferences and ignores unknown values', () => {
    savePreference('test-theme', 'light')
    expect(readPreference('test-theme', ['light', 'dark'], 'dark')).toBe('light')
    savePreference('test-theme', 'invalid')
    expect(readPreference('test-theme', ['light', 'dark'], 'dark')).toBe('dark')
    localStorage.removeItem('test-theme')
  })

  it('returns localized terminal output for all informational commands', () => {
    for (const language of [locales.es, locales.en]) {
      for (const command of commands.filter(value => value !== 'clear')) {
        expect(terminalOutput(command, language)).not.toBe(language.lab.unknown)
      }
      expect(terminalOutput('unsupported', language)).toBe(language.lab.unknown)
    }
  })
})
