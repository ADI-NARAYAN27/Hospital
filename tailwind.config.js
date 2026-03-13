/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eef6ff",
          100: "#d8eaff",
          200: "#bfdbfe",
          500: "#2563eb",
          600: "#1d4ed8",
          700: "#1e40af"
        },
        accent: {
          50: "#ecfdf3",
          100: "#d1fae5",
          500: "#16a34a",
          600: "#15803d"
        }
      },
      fontFamily: {
        display: ["Outfit", "sans-serif"],
        sans: ["Plus Jakarta Sans", "sans-serif"]
      },
      boxShadow: {
        soft: "0 18px 40px rgba(37, 99, 235, 0.08)",
        card: "0 10px 30px rgba(15, 23, 42, 0.08)"
      },
      backgroundImage: {
        "hero-pattern":
          "radial-gradient(circle at top left, rgba(37,99,235,0.18), transparent 32%), radial-gradient(circle at bottom right, rgba(22,163,74,0.16), transparent 30%)"
      }
    }
  },
  plugins: []
};
