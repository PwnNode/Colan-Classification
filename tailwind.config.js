/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        pmest: {
          p: '#10b981', // emerald for Personality
          m: '#f59e0b', // amber for Matter
          e: '#ef4444', // red for Energy
          s: '#0ea5e9', // sky for Space
          t: '#8b5cf6', // purple for Time
          mc: '#6366f1', // indigo for Main Class
          aci: '#14b8a6', // teal for Common Isolates
        }
      }
    },
  },
  plugins: [],
}
