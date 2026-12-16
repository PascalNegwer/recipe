<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useDropboxAPI } from '../composables/useDropboxAPI'
import { useVisionAPI } from '../composables/useVisionAPI'

const dropboxAPI = useDropboxAPI()
const clientIdInput = ref('')
const currentClientId = ref('')
const isSignedIn = ref(false)
const errorMessage = ref('')
const visionAPI = useVisionAPI()
const apiKeyInput = ref('')
const currentApiKey = ref('')

function saveApiKey() {
  errorMessage.value = ''
  try {
    visionAPI.setApiKey(apiKeyInput.value)
    currentApiKey.value = visionAPI.getApiKey()
    apiKeyInput.value = ''
  } catch (err: any) {
    errorMessage.value = err.message
  }
}

function resetApiKey() {
  visionAPI.clearApiKey()
  currentApiKey.value = ''
}
const appOrigin = window.location.origin + import.meta.env.BASE_URL

onMounted(async () => {
  dropboxAPI.initializeFromStorage()
  currentClientId.value = dropboxAPI.getClientId() || ''
  currentApiKey.value = visionAPI.getApiKey()
})

function saveClientId() {
  errorMessage.value = ''

  if (!clientIdInput.value.trim()) {
    errorMessage.value = 'Please enter your Dropbox App Key.'
    return
  }

  try {
    dropboxAPI.setClientId(clientIdInput.value.trim())
    currentClientId.value = dropboxAPI.getClientId()
    clientIdInput.value = ''
  } catch (err: any) {
    errorMessage.value = err.message || 'Could not save the Dropbox App Key.'
  }
}

async function connectDropbox() {
  if (!currentClientId.value) {
    errorMessage.value = 'Please add a Dropbox App Key before authorizing.'
    return
  }

  errorMessage.value = ''

  try {
    await dropboxAPI.startOAuth()
  } catch (err: any) {
    errorMessage.value = err.message || 'Failed to start Dropbox authorization.'
  }
}

function resetClientId() {
  dropboxAPI.clearClientId()
  currentClientId.value = ''
  isSignedIn.value = false
  localStorage.removeItem('dropbox_acess_token')
  localStorage.removeItem('dropbox_acess_token_expires_at')
  localStorage.removeItem('dropbox_refresh_token')
}
</script>

<template>
  <div class="container">
    <h1>Dropbox Setup</h1>

    <section class="auth-section">
      <h2>Step 1: Configure your Dropbox App Key</h2>
      <p>
        To use the recipe manager, add your Dropbox App Key and then authorize the app.
      </p>
      <ol>
        <li>Open <a href="https://www.dropbox.com/developers/apps" target="_blank">Dropbox Developers</a>.</li>
        <li>Create a new app with <strong>Scoped App</strong> and <strong>Full Dropbox</strong> access.</li>
        <li>Set the redirect URI to:</li>
        <code>{{ appOrigin }}oauth/callback</code>
        <li>Enable these scopes: <strong>files.content.read</strong>, <strong>files.content.write</strong>, <strong>files.metadata.read</strong>.</li>
      </ol>

      <div class="form-group">
        <label for="client-id">Dropbox App Key</label>
        <input
          id="client-id"
          type="text"
          v-model="clientIdInput"
          placeholder="Paste your Dropbox App Key here"
          @keyup.enter="saveClientId"
        />
      </div>
      <button @click="saveClientId">Save Dropbox App Key</button>

      <div v-if="currentClientId" class="saved-info">
        <p>
          <strong>Dropbox App Key saved.</strong>
        </p>
        <button @click="connectDropbox">Authorize Dropbox</button>
        <button @click="resetClientId" class="cancel-btn">Reset App Key</button>
      </div>

      <div v-if="errorMessage" class="error-message">
        ⚠️ {{ errorMessage }}
      </div>
    </section>
    <section class="auth-section">
      <h2>Optional: Mistral API Key (Rezept aus Foto erkennen)</h2>
      <p>
        Hinterlege einen <a href="https://console.mistral.ai/api-keys" target="_blank">Mistral API Key</a>,
        damit Rezeptfotos per Vision-Modell in Zutaten und Anweisungen umgewandelt werden können.
      </p>
      <div class="form-group">
        <label for="mistral-api-key">Mistral API Key</label>
        <input
          id="mistral-api-key"
          type="password"
          v-model="apiKeyInput"
          placeholder="Paste your Mistral API Key here"
          @keyup.enter="saveApiKey"
        />
      </div>
      <button @click="saveApiKey">Save API Key</button>
      <div v-if="currentApiKey" class="saved-info">
        <p><strong>Mistral API Key saved.</strong></p>
        <button @click="resetApiKey" class="cancel-btn">Reset API Key</button>
      </div>
    </section>
  </div>
</template>
