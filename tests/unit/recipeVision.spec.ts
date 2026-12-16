import { describe, it, expect } from 'vitest'
import { parseVisionRecipe, normalizeUnit, buildVisionPrompt } from '../../src/utils/recipeVision'

describe('normalizeUnit', () => {
  it('maps aliases to internal units', () => {
    expect(normalizeUnit('g')).toBe('g')
    expect(normalizeUnit('Kilogramm')).toBe('kg')
    expect(normalizeUnit('Stück')).toBe('piece')
    expect(normalizeUnit('Zehe')).toBe('clove')
    expect(normalizeUnit('TL')).toBe('teaspoon')
    expect(normalizeUnit('Esslöffel')).toBe('tablespoon')
  })

  it('returns empty string for unknown or missing units', () => {
    expect(normalizeUnit('pkg')).toBe('')
    expect(normalizeUnit('')).toBe('')
    expect(normalizeUnit(undefined)).toBe('')
  })
})

describe('parseVisionRecipe', () => {
  it('parses raw JSON', () => {
    const result = parseVisionRecipe(JSON.stringify({
      name: 'Pancakes',
      portions: 4,
      ingredients: [
        { name: 'Mehl', quantity: 250, unit: 'g' },
        { name: 'Eier', amount: 2, unit: 'Stück' }
      ],
      instructions: '<ul><li>rühren</li></ul>'
    }))
    expect(result.name).toBe('Pancakes')
    expect(result.portions).toBe(4)
    expect(result.ingredients).toEqual([
      { name: 'Mehl', qty: 250, unit: 'g' },
      { name: 'Eier', qty: 2, unit: 'piece' }
    ])
    expect(result.instructions).toContain('<li>rühren</li>')
  })

  it('parses JSON wrapped in a markdown code block', () => {
    const result = parseVisionRecipe('Hier ist das Rezept:\n```json\n{"name":"Suppe","ingredients":[],"instructions":""}\n```')
    expect(result.name).toBe('Suppe')
  })

  it('drops ingredients without a name', () => {
    const result = parseVisionRecipe('{"name":"X","ingredients":[{"qty":1},{"name":"Milch","qty":100,"unit":"ml"}]}')
    expect(result.ingredients).toEqual([{ name: 'Milch', qty: 100, unit: 'ml' }])
  })

  it('throws on invalid input', () => {
    expect(() => parseVisionRecipe('')).toThrow()
    expect(() => parseVisionRecipe('kein json hier')).toThrow()
    expect(() => parseVisionRecipe('{kaputt')).toThrow()
  })
})

describe('buildVisionPrompt', () => {
  it('asks for JSON with the expected schema', () => {
    const prompt = buildVisionPrompt()
    expect(prompt).toContain('JSON')
    expect(prompt).toContain('ingredients')
    expect(prompt).toContain('instructions')
  })
})
