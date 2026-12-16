import { setActivePinia, createPinia } from 'pinia'
import { describe, it, expect, beforeEach, vi } from 'vitest'

const listRecipes = vi.fn()
const getRecipe = vi.fn()

vi.mock('../../src/composables/useDropboxAPI', () => ({
  useDropboxAPI: () => ({
    isAuthenticated: () => true,
    listRecipes,
    getRecipe
  })
}))

import { useRecipeStore } from '../../src/stores/recipes'

const demoRecipe = {
  id: 'demo-1',
  name: 'Pancakes',
  ingredients: [{ name: 'Mehl', quantity: 250, unit: 'g' }],
  instructions: '<ul><li>Test</li></ul>',
  tags: ['Frühstück']
}

describe('recipes store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    localStorage.clear()
    vi.clearAllMocks()
  })

  it('loads recipes from localStorage cache', async () => {
    localStorage.setItem('recipes_cache', JSON.stringify({
      data: [demoRecipe],
      timestamp: Date.now(),
      version: 2
    }))
    listRecipes.mockResolvedValue([demoRecipe])

    const store = useRecipeStore()
    await store.initializeStore()

    expect(store.recipes).toHaveLength(1)
    expect(store.recipes[0].name).toBe('Pancakes')
  })

  it('syncs recipes from dropbox on force', async () => {
    listRecipes.mockResolvedValue([demoRecipe])

    const store = useRecipeStore()
    await store.syncWithDropbox(true)

    expect(listRecipes).toHaveBeenCalled()
    expect(store.recipes[0].id).toBe('demo-1')
    expect(store.error).toBeNull()
  })

  it('keeps cached recipes when sync fails', async () => {
    localStorage.setItem('recipes_cache', JSON.stringify({
      data: [demoRecipe],
      timestamp: Date.now(),
      version: 2
    }))
    listRecipes.mockRejectedValue(new Error('network down'))

    const store = useRecipeStore()
    await store.initializeStore()
    await store.syncWithDropbox(true)

    expect(store.recipes).toHaveLength(1)
    expect(store.error).toContain('network down')
  })

  it('loads a single recipe by id', async () => {
    getRecipe.mockResolvedValue(demoRecipe)

    const store = useRecipeStore()
    const recipe = await store.loadRecipe('demo-1')

    expect(getRecipe).toHaveBeenCalledWith('demo-1')
    expect(recipe.name).toBe('Pancakes')
  })
})
