const {heroui} = require('@heroui/theme');
    /** @type {import('tailwindcss').Config} */
    export default {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./node_modules/@heroui/theme/dist/components/(input|form).js"
  ],
      theme: {
        extend: {},
      },
  plugins: [heroui()],
    }