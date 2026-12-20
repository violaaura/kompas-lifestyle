import antfu from '@antfu/eslint-config'

export default antfu({
  vue: true,
  typescript: true,
  stylistic: false,
  ignores: ['.github/**', 'dist/**', 'node_modules/**', 'CLAUDE.md'],
  rules: {
    quotes: ['error', 'single', { avoidEscape: true, allowTemplateLiterals: true }],
    'vue/block-order': ['error', { order: ['template', 'script', 'style'] }],
    'vue/singleline-html-element-content-newline': ['off'],
    'vue/html-self-closing': ['error', { html: { void: 'any', normal: 'any', component: 'any' } }],
    'vue/component-name-in-template-casing': ['error', 'PascalCase'],
    'node/prefer-global/process': 'off',
    'import/no-unresolved': 'off',
    'perfectionist/sort-imports': 'off',
    'unused-imports/no-unused-imports': 'warn',
    'no-unused-vars': ['warn', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
    'no-console': ['warn', { allow: ['warn', 'error', 'info'] }],
  },
})
