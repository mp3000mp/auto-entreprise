import pluginVue from 'eslint-plugin-vue'
import { defineConfigWithVueTs, vueTsConfigs } from '@vue/eslint-config-typescript'
import skipFormatting from '@vue/eslint-config-prettier/skip-formatting'

// A later config block replaces the rule's options instead of merging them: each block
// repeats the patterns of the broader ones.
const noParentImports = { group: ['../*'], message: 'Use the @/ alias instead.' }
const noTestImports = {
  group: ['@tests/*'],
  message: 'Test fixtures must not end up in the app bundle.',
}
const noApiClient = {
  group: ['@/misc/api-client'],
  message: 'API calls go through the Pinia store that owns the data.',
}
const restrictImports = (...patterns) => ({
  'no-restricted-imports': ['error', { patterns }],
})

export default defineConfigWithVueTs(
  {
    name: 'app/files-to-lint',
    files: ['**/*.{ts,mts,tsx,vue}'],
  },
  {
    name: 'app/files-to-ignore',
    ignores: ['**/dist/**', '**/dist-ssr/**', '**/coverage/**', '**/storybook-static/**'],
  },
  pluginVue.configs['flat/essential'],
  vueTsConfigs.recommended,
  skipFormatting,
  {
    rules: {
      '@typescript-eslint/no-unused-expressions': ['error', { allowTernary: true }],
    },
  },
  {
    name: 'app/imports',
    files: ['src/**', 'tests/**'],
    rules: restrictImports(noParentImports),
  },
  {
    name: 'app/imports-outside-tests',
    files: ['src/**'],
    ignores: ['**/__tests__/**'],
    rules: restrictImports(noParentImports, noTestImports),
  },
  {
    name: 'app/imports-in-views',
    files: ['src/views/**', 'src/components/**'],
    ignores: ['**/__tests__/**'],
    rules: restrictImports(noParentImports, noTestImports, noApiClient),
  },
)
