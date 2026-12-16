import { computed, type Ref } from 'vue'
import { useRecipeStore } from '../stores/recipes'
import type { Recipe } from '../types'

export function useRecipeSearch(searchQuery: Ref<string>) {
  const store = useRecipeStore()

  const filteredRecipes = computed(() => {
    if (!searchQuery.value.trim()) {
      return store.recipes
    }
    
    const query = searchQuery.value.toLowerCase().trim()
    return store.recipes.filter((recipe: Recipe) => {
      // Search in recipe name
      const nameMatch = recipe.name.toLowerCase().includes(query)
      
      // Search in tags
      const tagsMatch = recipe.tags && recipe.tags.some((tag: string) =>
        tag.toLowerCase().includes(query)
      )
      
      return nameMatch || tagsMatch
    })
  })

  return {
    filteredRecipes
  }
}
