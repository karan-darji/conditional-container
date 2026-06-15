const mix = require('laravel-mix')
require('./nova.mix')

mix
  .setPublicPath('dist')
  .vue({ version: 3 })
  .js('resources/js/field.js', 'js')
  .nova('digital-creative/conditional-container');
