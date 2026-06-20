export default {
  content: ["./app/**/*.{js,jsx}", "./app/root.jsx"],
  theme: {
    extend: {
      colors: {
        bg: "#05070f",
        surface: "#111827",
        accent: "#7c3aed",
        glow: "#8b5cf6",
      },
      boxShadow: {
        neon: "0 20px 60px rgba(124, 58, 237, 0.24)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-18px)" },
        },
        revealUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        typewriter: {
          from: { width: "0" },
          to: { width: "100%" },
        },
      },
      animation: {
        float: "float 8s ease-in-out infinite",
        revealUp: "revealUp 0.9s ease-out forwards",
        typewriter: "typewriter 3.5s steps(32) 1 forwards",
      },
    },
  },
  plugins: [],
};
