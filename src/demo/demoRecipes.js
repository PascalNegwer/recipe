export const demoRecipes = [
  {
    id: 'demo-1',
    name: 'Pancakes',
    tags: ['Frühstück'],
    portions: 4,
    ingredients: [
      { name: 'Mehl', quantity: 250, unit: 'g' },
      { name: 'Milch', quantity: 300, unit: 'ml' },
      { name: 'Eier', quantity: 2, unit: 'piece' }
    ],
    instructions:
      '<p>Alles verrühren:</p><ul><li>Mehl und Milch glatt rühren</li><li>Eier unterheben</li><li>In der Pfanne ausbacken</li></ul><p><strong>Guten Appetit!</strong></p>',
    created: '2026-01-01T00:00:00Z',
    modified: '2026-01-01T00:00:00Z'
  },
  {
    id: 'demo-2',
    name: 'Spaghetti Aglio e Olio',
    tags: ['Pasta', 'schnell'],
    portions: 2,
    ingredients: [
      { name: 'Spaghetti', quantity: 200, unit: 'g' },
      { name: 'Knoblauch', quantity: 3, unit: 'piece' },
      { name: 'Olivenöl', quantity: 50, unit: 'ml' }
    ],
    instructions:
      '<ol><li>Spaghetti kochen</li><li>Knoblauch in Öl anschwitzen</li><li>Alles vermengen</li></ol>',
    created: '2026-01-02T00:00:00Z',
    modified: '2026-01-02T00:00:00Z'
  }
]

export const demoVisionResponse = JSON.stringify({
  name: 'Pancakes (aus Bild erkannt)',
  portions: 4,
  ingredients: [
    { name: 'Mehl', qty: 250, unit: 'g' },
    { name: 'Milch', qty: 300, unit: 'ml' },
    { name: 'Eier', qty: 2, unit: 'Stück' }
  ],
  instructions: '<p>Alles verrühren:</p><ul><li>Mehl und Milch glatt rühren</li><li>Eier unterheben</li><li>In der Pfanne ausbacken</li></ul>'
})
