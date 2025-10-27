// resources/themes/admin/tailwind-config.cjs
module.exports = {
  presets: [require('./tailwind-preset.cjs')],
  content: [
    './resources/views/**/*.php',
    './resources/js/**/*.{js,ts,jsx,tsx,vue}',
    './resources/themes/admin/**/*.{php,css}',
    './storage/framework/views/*.php',
  ],
};
