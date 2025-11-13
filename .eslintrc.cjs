/* eslint-env node */
require('@eslint/js')
const pluginVue = require('eslint-plugin-vue')
const { FlatCompat } = require('@eslint/eslintrc')

const compat = new FlatCompat({
  baseDirectory: __dirname,
})

module.exports = [
  ...compat.extends('plugin:vue/vue3-essential'),
  pluginVue.configs['flat/essential'],
  {
    rules: {
      'vue/multi-word-component-names': 'off',
    },
  },
]

