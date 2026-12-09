import { setActivePinia, createPinia } from 'pinia'
import { describe, it, expect, beforeEach, vi } from 'vitest'
import { mount } from '@vue/test-utils'

vi.mock('../../src/composables/useDropboxAPI', () => ({
  useDropboxAPI: () => ({
    initializeFromStorage: () => {},
    getClientId: () => 'demo',
    initializeAuth: async () => true,
    isAuthenticated: () => true,
    listRecipes: async () => [],
    getRecipe: async () => null
  })
}))

vi.mock('vue-router', () => ({
  useRouter: () => ({ replace: vi.fn(), push: vi.fn() }),
  useRoute: () => ({ params: {} }),
  matchedRouteKey: Symbol('matchedRouteKey')
}))

import RecipeEditPage from '../../src/pages/RecipeEditPage.vue'

describe('RecipeEditPage vision import', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    localStorage.clear()
    vi.clearAllMocks()
    vi.stubEnv('VITE_DEMO_MODE', '1')
  })

  it('fills name, portions and ingredients from the demo vision response', async () => {
    const wrapper = mount(RecipeEditPage, { props: { id: undefined } })
    await vi.waitFor(() => {
      expect(wrapper.find('#recipe-image').exists()).toBe(true)
    })
    const extractButton = wrapper.findAll('button').find((b) => b.text().includes('Zutaten aus Bild erkennen'))
    expect(extractButton).toBeTruthy()
    await extractButton.trigger('click')
    await vi.waitFor(() => {
      expect(wrapper.find('#name').element.value).toBe('Pancakes (aus Bild erkannt)')
    })
    const ingredientInputs = wrapper.findAll('.grid.grid-cols-12 input')
    expect(ingredientInputs[0].element.value).toBe('Mehl')
    expect(wrapper.vm.recipe.ingredients).toHaveLength(3)
    expect(wrapper.vm.recipe.portions).toBe(4)
  })
})
