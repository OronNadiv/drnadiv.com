import neostandard from 'neostandard'
import reactPlugin from 'eslint-plugin-react'

export default [
  {
    ignores: ['public/**', '.cache/**', 'node_modules/**']
  },
  ...neostandard({
    ignores: ['public/**', '.cache/**', 'node_modules/**']
  }),
  reactPlugin.configs.flat.recommended,
  {
    settings: {
      react: {
        version: 'detect'
      }
    },
    languageOptions: {
      globals: {
        __PATH_PREFIX__: 'readonly',
        Atomics: 'readonly',
        Sentry: 'readonly',
        SharedArrayBuffer: 'readonly'
      },
      parserOptions: {
        ecmaFeatures: {
          jsx: true
        },
        ecmaVersion: 2022,
        sourceType: 'module'
      }
    },
    rules: {
      ...reactPlugin.configs.flat.recommended.rules,
      'react/prop-types': 0,
      '@stylistic/space-before-function-paren': [
        'error',
        {
          anonymous: 'never',
          named: 'never',
          asyncArrow: 'never',
          catch: 'always'
        }
      ],
      '@stylistic/jsx-pascal-case': 0,
      'react/jsx-handler-names': 0
    }
  }
]
