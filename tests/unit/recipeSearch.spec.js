import { setActivePinia, createPinia } from 'pinia'
import { describe, it, expect, beforeEach } from 'vitest'
import { ref } from 'vue'

import { useRecipeStore } from '../../src/stores/recipes'
import { useRecipeSearch } from '../../src/composables/useRecipeSearch'

describe('useRecipeSearch', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    localStorage.clear()
    const store = useRecipeStore()
    store.recipes = [
      { id: '1', name: 'Pancakes', tags: ['Frühstück'] },
      { id: '2', name: 'Spaghetti Aglio e Olio', tags: ['Pasta', 'schnell'] }
    ]
  })

  it('returns all recipes for an empty query', () => {
    const { filteredRecipes } = useRecipeSearch(ref(''))
    expect(filteredRecipes.value).toHaveLength(2)
  })

  it('filters by name', () => {
    const { filteredRecipes } = useRecipeSearch(ref('pancakes'))
    expect(filteredRecipes.value).toHaveLength(1)
    expect(filteredRecipes.value[0].id).toBe('1')
  })

  it('filters by tag, case-insensitive', () => {
    const { filteredRecipes } = useRecipeSearch(ref('PASTA'))
    expect(filteredRecipes.value).toHaveLength(1)
    expect(filteredRecipes.value[0].name).toBe('Spaghetti Aglio e Olio')
  })

  it('returns nothing when nothing matches', () => {
    const { filteredRecipes } = useRecipeSearch(ref('pizza'))
    expect(filteredRecipes.value).toHaveLength(0)
  })
})
