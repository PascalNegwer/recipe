import pluginVue from 'eslint-plugin-vue'
import tseslint from 'typescript-eslint'
import globals from 'globals'

const tsConfigs = tseslint.configs.recommended.map((config) =>
  config.files ? config : { ...config, files: ['**/*.{ts,mts,cts}'] }
)

export default [
  ...pluginVue.configs['flat/recommended'],
  ...tsConfigs,
  {
    files: ['**/*.vue'],
    languageOptions: {
      parserOptions: {
        parser: tseslint.parser
      }
    }
  },
  {
    files: ['**/*.{js,mjs,cjs,ts,mts,cts,vue}'],
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node
      }
    }
  },
  {
    ignores: ['dist/**', 'node_modules/**']
  }
]
