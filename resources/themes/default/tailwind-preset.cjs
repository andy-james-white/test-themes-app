/** @type {import('tailwindcss').Config} */
const colors = require('tailwindcss/colors');

const brand = {
  50:"#eef2ff",100:"#e0e7ff",200:"#c7d2fe",300:"#a5b4fc",400:"#818cf8",
  500:"#6366f1",600:"#4f46e5",700:"#4338ca",800:"#3730a3",900:"#312e81",950:"#1e1b4b"
};

module.exports = {
  theme: {
    extend: {
      colors: {
      ...colors,
      blue: brand,
      primary: brand,
      success: colors.emerald,
      warning: colors.amber,
      danger:  colors.rose,
      info:    colors.sky,
      transparent: 'transparent',
      current: 'currentColor',
      black: colors.black,
      white: colors.white,
    },
    fontFamily: { sans: ['Inter','ui-sans-serif','system-ui','sans-serif'] },
    borderRadius: { lg:'0.6rem', xl:'0.9rem', '2xl':'1.2rem' },
    },
  },
};
