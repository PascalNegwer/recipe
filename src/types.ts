export interface Ingredient {
  name: string
  qty: number | null
  unit: string
}

export interface Recipe {
  id: string
  name: string
  tags: string[]
  portions: number
  ingredients: Ingredient[]
  instructions: string
  image?: string
  created?: string
  modified?: string
}

export interface VisionRecipe {
  name: string
  portions: number | null
  ingredients: Ingredient[]
  instructions: string
}

export interface DropboxAPI {
  initializeFromStorage: () => void
  setClientId: (id: string) => void
  getClientId: () => string
  clearClientId: () => void
  setAccessToken: (token: string) => void
  getAccessToken: () => string
  isAuthenticated: () => boolean
  initializeAuth: () => Promise<boolean>
  listRecipes: () => Promise<Recipe[]>
  getRecipe: (id: string) => Promise<Recipe>
  createRecipe: (recipe: Recipe) => Promise<string>
  updateRecipe: (recipe: Recipe) => Promise<string>
  deleteRecipe: (id: string) => Promise<boolean>
  startOAuth: () => Promise<void>
  handleOAuthCallback: (code: string) => Promise<void>
  refreshToken: () => Promise<void>
}

export interface VisionAPI {
  getApiKey: () => string
  setApiKey: (key: string) => void
  clearApiKey: () => void
  extractRecipeFromImage: (imageDataUrl?: string) => Promise<VisionRecipe>
}
