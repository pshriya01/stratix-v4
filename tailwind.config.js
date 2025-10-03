/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          main: "#783C91",
          dark: "#3F214C",
          light: "#AA86B9",
        },
        secondary: {
          main: "#90789B",
          light: "#F0E2F6",
        },
        text: {
          primary: "#1E002B",
          secondary: "#676767",
        },
        grey: {
          100: "#EFECF0",
          200: "#DCD0E1",
          300: "#CFCFCF",
          400: "#DFDFDF",
        },
      },
      fontFamily: {
        sans: ["Poppins", "-apple-system", "Roboto", "Helvetica", "sans-serif"],
      },
    },
  },
  plugins: [],
  // Important: Add this to prevent conflicts with Material-UI
  corePlugins: {
    preflight: false, // Disable Tailwind's base styles to avoid conflicts
  },
};
