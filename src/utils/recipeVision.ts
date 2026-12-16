import type { VisionRecipe } from '../types'
const UNIT_ALIASES: Record<string, string> = {
  g: 'g', gramm: 'g', gram: 'g',
  kg: 'kg', kilogramm: 'kg',
  ml: 'ml', milliliter: 'ml',
  l: 'l', liter: 'l',
  stück: 'piece', stueck: 'piece', piece: 'piece', stk: 'piece',
  prise: 'pinch', pinch: 'pinch',
  zehe: 'clove', clove: 'clove', knoblauchzehe: 'clove',
  teelöffel: 'teaspoon', telöffel: 'teaspoon', tl: 'teaspoon', teaspoon: 'teaspoon',
  esslöffel: 'tablespoon', el: 'tablespoon', tablespoon: 'tablespoon'
}

export function normalizeUnit(unit?: string | null): string {
  if (!unit) return ''
  const key = String(unit).toLowerCase().trim().replace(/[.\s]/g, '')
  return UNIT_ALIASES[key] || ''
}

export function buildVisionPrompt() {
  return [
    'Analysiere dieses Foto eines Rezepts (handschriftlich oder gedruckt).',
    'Extrahiere den Rezeptnamen, die Zutaten mit Menge und Einheit sowie die Zubereitungsschritte.',
    'Antworte ausschließlich mit JSON in diesem Format:',
    '{"name": "...", "portions": 4, "ingredients": [{"name": "...", "qty": 250, "unit": "g"}], "instructions": "<p>...</p><ul><li>...</li></ul>"}',
    'Einheiten müssen einem dieser Werte entsprechen: g, kg, ml, l, piece, pinch, clove, teaspoon, tablespoon.',
    'Keine Erklärungen, nur das JSON.'
  ].join('\n')
}

export function parseVisionRecipe(text: string): VisionRecipe {
  if (!text || typeof text !== 'string') {
    throw new Error('Leere Antwort des Vision-Modells.')
  }

  let jsonText = text.trim()
  const codeBlock = jsonText.match(/```(?:json)?\s*([\s\S]*?)```/i)
  if (codeBlock) {
    jsonText = codeBlock[1].trim()
  } else {
    const firstBrace = jsonText.indexOf('{')
    const lastBrace = jsonText.lastIndexOf('}')
    if (firstBrace === -1 || lastBrace === -1) {
      throw new Error('Kein JSON in der Antwort gefunden.')
    }
    jsonText = jsonText.slice(firstBrace, lastBrace + 1)
  }

  let parsed
  try {
    parsed = JSON.parse(jsonText)
  } catch {
    throw new Error('Antwort des Vision-Modells ist kein gültiges JSON.')
  }

  const ingredients = Array.isArray(parsed.ingredients)
    ? parsed.ingredients
        .filter((i: any) => i && i.name)
        .map((i: any) => ({
          name: String(i.name).trim(),
          qty: Number(i.qty ?? i.quantity ?? i.amount) || null,
          unit: normalizeUnit(i.unit)
        }))
    : []

  return {
    name: parsed.name ? String(parsed.name).trim() : '',
    portions: Number(parsed.portions) || null,
    ingredients,
    instructions: parsed.instructions ? String(parsed.instructions) : ''
  }
}
