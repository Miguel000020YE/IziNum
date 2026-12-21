/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: "#2563ff", dark: "#1747d6", light: "#e8f0ff", sky: "#38bdf8" },
        ink: "#0b1b3f",
      },
      keyframes: {
        float: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-14px)" } },
        spin3d: { "0%": { transform: "rotateY(-22deg) rotateX(8deg)" }, "50%": { transform: "rotateY(22deg) rotateX(-4deg)" }, "100%": { transform: "rotateY(-22deg) rotateX(8deg)" } },
        pop: { "0%": { opacity: "0", transform: "scale(.6) translateY(10px)" }, "60%": { opacity: "1", transform: "scale(1.06)" }, "100%": { opacity: "1", transform: "scale(1)" } },
        orb: { "0%,100%": { transform: "translate(0,0) scale(1)" }, "50%": { transform: "translate(30px,-40px) scale(1.15)" } },
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        shine: { from: { transform: "translateX(-120%) skewX(-20deg)" }, to: { transform: "translateX(320%) skewX(-20deg)" } },
        rise: { from: { opacity: "0", transform: "translateY(24px)" }, to: { opacity: "1", transform: "translateY(0)" } },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-slow": "float 9s ease-in-out infinite",
        spin3d: "spin3d 9s ease-in-out infinite",
        pop: "pop .6s ease-out both",
        orb: "orb 14s ease-in-out infinite",
        marquee: "marquee 28s linear infinite",
        shine: "shine 3.2s ease-in-out infinite",
        rise: "rise .8s ease-out both",
      },
    },
  },
  plugins: [],
};
