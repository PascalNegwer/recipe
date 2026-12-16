import { demoRecipes } from './demoRecipes'
import type { DropboxAPI, Recipe } from '../types'

export function createDemoDropboxAPI(): DropboxAPI {
  let recipes: Recipe[] = demoRecipes.map((r) => ({ ...r }))

  return {
    initializeFromStorage() {},
    setClientId() {},
    getClientId() {
      return 'demo'
    },
    clearClientId() {},
    setAccessToken() {},
    getAccessToken() {
      return 'demo-token'
    },
    isAuthenticated() {
      return true
    },
    async initializeAuth() {
      return true
    },
    async listRecipes() {
      return recipes.map((r) => ({ ...r }))
    },
    async getRecipe(id) {
      const recipe = recipes.find((r) => String(r.id) === String(id))
      if (!recipe) throw new Error(`Recipe ${id} not found`)
      return { ...recipe }
    },
    async createRecipe(recipe) {
      recipes.push({ ...recipe })
      return recipe.id
    },
    async updateRecipe(recipe) {
      const index = recipes.findIndex((r) => String(r.id) === String(recipe.id))
      if (index >= 0) recipes[index] = { ...recipe }
      return recipe.id
    },
    async deleteRecipe(id) {
      recipes = recipes.filter((r) => String(r.id) !== String(id))
      return true
    },
    async startOAuth() {},
    async handleOAuthCallback() {},
    async refreshToken() {}
  }
}
