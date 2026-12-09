import { setActivePinia, createPinia } from 'pinia'
import { describe, it, expect, beforeEach, vi } from 'vitest'
import { mount } from '@vue/test-utils'

const getRecipe = vi.fn()

vi.mock('../../src/composables/useDropboxAPI', () => ({
  useDropboxAPI: () => ({
    initializeFromStorage: () => {},
    getClientId: () => 'demo',
    initializeAuth: async () => true,
    isAuthenticated: () => true,
    getRecipe
  })
}))

vi.mock('vue-router', () => ({
  useRouter: () => ({ replace: vi.fn() })
}))

import RecipeDetailPage from '../../src/pages/RecipeDetailPage.vue'
import { useRecipeStore } from '../../src/stores/recipes'

const demoRecipe = {
  id: 'demo-1',
  name: 'Pancakes',
  portions: 4,
  ingredients: [{ name: 'Mehl', quantity: 250, unit: 'g' }],
  instructions:
    '<p>Alles verrühren:</p><ul><li>Mehl und Milch glatt rühren</li><li>Eier unterheben</li><li>In der Pfanne ausbacken</li></ul>',
  tags: ['Frühstück']
}

describe('RecipeDetailPage', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    localStorage.clear()
    vi.clearAllMocks()
    getRecipe.mockResolvedValue(demoRecipe)
  })

  it('renders the recipe name and ingredients', async () => {
    const wrapper = mount(RecipeDetailPage, { props: { id: 'demo-1' } })
    await vi.waitFor(() => {
      expect(wrapper.text()).toContain('Pancakes')
    })
    expect(wrapper.text()).toContain('Mehl')
  })

  it('renders instructions as a bullet list inside .ql-editor-out', async () => {
    const wrapper = mount(RecipeDetailPage, { props: { id: 'demo-1' } })
    await vi.waitFor(() => {
      expect(wrapper.findAll('.ql-editor-out ul li')).toHaveLength(3)
    })
    expect(wrapper.find('.ql-editor-out ul li').text()).toBe('Mehl und Milch glatt rühren')
  })
})
