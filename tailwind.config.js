/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        char: "#1E211C",
        ash: "#EFE9DD",
        ember: "#BF4E30",
        brass: "#A8823A",
        ink: "#26241F",
        smoke: "#6E6A5E",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        body: ["var(--font-public-sans)", "sans-serif"],
        mono: ["var(--font-plex-mono)", "monospace"],
      },
      letterSpacing: {
        widest2: "0.28em",
      },
      backgroundImage: {
        "ticket-scallop":
          "radial-gradient(circle at 6px 6px, transparent 6px, currentColor 6.5px)",
      },
    },
  },
  plugins: [],
};
