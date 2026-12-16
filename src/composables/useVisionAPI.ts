import { buildVisionPrompt, parseVisionRecipe } from '../utils/recipeVision'
import type { VisionAPI, VisionRecipe } from '../types'
import { demoVisionResponse } from '../demo/demoRecipes'

const STORAGE_KEY = 'mistral_api_key'
const MISTRAL_CHAT_URL = 'https://api.mistral.ai/v1/chat/completions'
const VISION_MODEL = 'pixtral-12b-2409'

export function useVisionAPI(): VisionAPI {
  function getApiKey() {
    return localStorage.getItem(STORAGE_KEY) || ''
  }

  function setApiKey(key: string) {
    if (!key.trim()) {
      throw new Error('API key cannot be empty')
    }
    localStorage.setItem(STORAGE_KEY, key.trim())
  }

  function clearApiKey() {
    localStorage.removeItem(STORAGE_KEY)
  }

  async function extractRecipeFromImage(imageDataUrl?: string) {
    if (import.meta.env.VITE_DEMO_MODE) {
      return parseVisionRecipe(demoVisionResponse)
    }

    const apiKey = getApiKey()
    if (!apiKey) {
      throw new Error('Bitte zuerst einen Mistral API Key auf der Setup-Seite hinterlegen.')
    }
    if (!imageDataUrl) {
      throw new Error('Bitte zuerst ein Rezeptbild hochladen.')
    }

    const response = await fetch(MISTRAL_CHAT_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: VISION_MODEL,
        messages: [
          {
            role: 'user',
            content: [
              { type: 'text', text: buildVisionPrompt() },
              { type: 'image_url', image_url: { url: imageDataUrl } }
            ]
          }
        ]
      })
    })

    if (!response.ok) {
      throw new Error(`Vision API Fehler (${response.status})`)
    }

    const data = await response.json()
    const content = data?.choices?.[0]?.message?.content
    return parseVisionRecipe(content)
  }

  return {
    getApiKey,
    setApiKey,
    clearApiKey,
    extractRecipeFromImage
  }
}
