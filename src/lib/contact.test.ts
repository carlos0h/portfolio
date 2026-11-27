import { describe, expect, it } from 'vitest'
import { academicProjects, projects } from '../data/projects'
import { buildMailto, validateContact } from './contact'

describe('buildMailto', () => {
  it('codifica assunto e corpo', () => {
    const url = buildMailto('a@b.com', { name: 'Ana & Bia', email: 'ana@x.com', message: 'Olá!\nTudo bem?' })
    expect(url.startsWith('mailto:a@b.com?subject=')).toBe(true)
    expect(url).not.toContain(' ')
    expect(url).not.toContain('+')
    expect(url).toContain('%26')
    expect(decodeURIComponent(url)).toContain('Ana & Bia (ana@x.com)')
  })
})

describe('validateContact', () => {
  it('aponta cada campo vazio ou inválido', () => {
    expect(Object.keys(validateContact({ name: ' ', email: 'x', message: '' }))).toEqual(['name', 'email', 'message'])
  })
  it('aceita dados completos', () => {
    expect(validateContact({ name: 'Ana', email: 'ana@x.com', message: 'Oi' })).toEqual({})
  })
})

describe('dados dos projetos', () => {
  it('só aponta para repositórios do próprio perfil', () => {
    const urls = [...projects.map((p) => p.repoUrl), ...academicProjects.map((p) => p.url)].filter(Boolean)
    for (const url of urls) expect(url).toMatch(/^https:\/\/github\.com\/carlos0h\//)
  })
})
