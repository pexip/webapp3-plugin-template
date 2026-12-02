import eslintConfigLove from 'eslint-config-love'
import eslintConfigPrettier from 'eslint-config-prettier'

export default [
  eslintConfigLove,
  eslintConfigPrettier,
  {
    files: ['**/*.ts', '**/*.tsx'],
    rules: {
      'no-console': ['error', { allow: ['log', 'warn', 'error'] }]
    }
  },
  {
    ignores: ['dist', 'eslint.config.js']
  }
]
