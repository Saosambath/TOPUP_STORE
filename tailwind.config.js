// tailwind.config.js
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      keyframes: {
        flame: {
          "0%, 100%": { transform: "scale(1)", color: "#fff7a5" },
          "50%": { transform: "scale(1.2)", color: "#ffd700" },
        },
      },
      animation: {
        "pulse-flame": "flame 1s infinite ease-in-out",
      },
      fontFamily: {
        // English fonts
        metropolis: ['Metropolis', 'sans-serif'],
        // Clean & modern
        inter: ['Inter', 'sans-serif'],
        poppins: ['Poppins', 'sans-serif'],
        roboto: ['Roboto', 'sans-serif'],

        // Elegant / luxury
        playfair: ['"Playfair Display"', 'serif'],
        merriweather: ['Merriweather', 'serif'],
        lora: ['Lora', 'serif'],

        // Futuristic / tech
        orbitron: ['Orbitron', 'sans-serif'],
        exo2: ['"Exo 2"', 'sans-serif'],
        audiowide: ['Audiowide', 'sans-serif'],

        // Minimal / geometric
        outfit: ['Outfit', 'sans-serif'],
        spaceGrotesk: ['"Space Grotesk"', 'sans-serif'],
        quicksand: ['Quicksand', 'sans-serif'],

        // Playful / rounded
        fredoka: ['Fredoka', 'sans-serif'],
        baloo: ['"Baloo 2"', 'sans-serif'],
        nunito: ['Nunito', 'sans-serif'],

        // Headline / bold
        bebas: ['"Bebas Neue"', 'sans-serif'],
        anton: ['Anton', 'sans-serif'],
        oswald: ['Oswald', 'sans-serif'],
        // Khmer fonts
        notoKhmer: ['"Noto Sans Khmer"', 'sans-serif'],
        kantumruy: ['"Kantumruy Pro"', 'sans-serif'],
        koulen: ['Koulen', 'sans-serif'],
        battambang: ['Battambang', 'sans-serif'],
        siemreap: ['Siemreap', 'sans-serif'],
        taprom: ['Taprom', 'sans-serif'],
        content: ['Content', 'sans-serif'],
        metal: ['Metal', 'sans-serif'],
        // Thai fonts
        notoThai: ['"Noto Sans Thai"', 'sans-serif'],
        sarabun: ['Sarabun', 'sans-serif'],
        prompt: ['Prompt', 'sans-serif'],
        kanit: ['Kanit', 'sans-serif'],
        mitr: ['Mitr', 'sans-serif'],
        chakraPetch: ['"Chakra Petch"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
