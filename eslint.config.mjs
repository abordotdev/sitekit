import js from '@eslint/js'
import astro from 'eslint-plugin-astro'

export default [
  {
    ignores: [
      'dist/',
      'dist-*/',
      'playwright-report/',
      'test-results/',
      'panel-cache/',
      '.astro/',
      'node_modules/',
      '.claude/',
      '.superpowers/',
      'docs/',
    ],
  },
  js.configs.recommended,
  ...astro.configs['flat/recommended'],
  {
    languageOptions: {
      globals: {
        process: 'readonly',
        console: 'readonly',
        URL: 'readonly',
      },
    },
  },
  {
    files: ['src/templates/**/*.js'],
    languageOptions: {
      globals: {
        window: 'readonly',
        document: 'readonly',
        requestAnimationFrame: 'readonly',
        cancelAnimationFrame: 'readonly',
      },
    },
  },
  {
    files: ['panel/**/*.js'],
    languageOptions: {
      globals: {
        document: 'readonly',
        fetch: 'readonly',
        console: 'readonly',
      },
    },
  },
  {
    // Playwright specs run in Node, but callbacks passed to evaluate() run in
    // the browser.
    files: ['tests/e2e/**/*.mjs', 'playwright.config.mjs'],
    languageOptions: {
      globals: {
        document: 'readonly',
        window: 'readonly',
        URLSearchParams: 'readonly',
      },
    },
  },
  {
    // Frontmatter Astro jest kompilowane do funkcji, wiec `return` na gornym
    // poziomie (np. wczesne przekierowanie) jest poprawnym, wspieranym przez
    // Astro wzorcem. Domyslny parser eslint-plugin-astro tego nie wie.
    files: ['**/*.astro'],
    languageOptions: {
      parserOptions: {
        ecmaFeatures: { globalReturn: true },
      },
    },
  },
]
