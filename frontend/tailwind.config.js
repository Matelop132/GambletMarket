/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Charte Graphique "PolyDark"
        poly: {
          base: '#14161b',    // Fond principal
          card: '#22252b',    // Fond des cartes
          panel: '#2c2f36',   // Fond sidebar/détails
          border: '#32363e',  // Bordures
          hover: '#4d535e',   // Bordures au survol
        },
        outcome: {
          yes: '#00bfa5',     // Texte Oui
          yesBg: '#0e4a3e',   // Fond Oui
          yesHover: '#135c4e',
          no: '#e15241',      // Texte Non
          noBg: '#4a2121',    // Fond Non
          noHover: '#5c2a2a',
        },
        text: {
          muted: '#8b949e',   // Texte secondaire
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}