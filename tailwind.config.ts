// const { fontFamily } = require("tailwindcss/defaultTheme");

// /** @type {import('tailwindcss').Config} */
// module.exports = {
//   darkMode: ["class"],
//   content: ["app/**/*.{ts,tsx}", "components/**/*.{ts,tsx}"],
//   theme: {
//     container: {
//       center: true,
//       padding: "2rem",
//       screens: {
//         "2xl": "1400px",
//       },
//     },
//     extend: {
//       colors: {
//         border: "hsl(var(--border))",
//         input: "hsl(var(--input))",
//         ring: "hsl(var(--ring))",
//         background: "hsl(var(--background))",
//         foreground: "hsl(var(--foreground))",
//         primary: {
//           DEFAULT: "#1A3636", // Updated
//           foreground: "hsl(var(--primary-foreground))",
//         },
//         secondary: {
//           DEFAULT: "#40534C", // Updated
//           foreground: "hsl(var(--secondary-foreground))",
//         },
//         tertiary: {
//           DEFAULT: "#677D6A", // Updated
//           foreground: "hsl(var(--tertiary-foreground))",
//         },
//         accent: {
//           DEFAULT: "#D6BD98", // Updated
//           foreground: "hsl(var(--accent-foreground))",
//         },
//         destructive: {
//           DEFAULT: "hsl(var(--destructive))",
//           foreground: "hsl(var(--destructive-foreground))",
//         },
//         muted: {
//           DEFAULT: "hsl(var(--muted))",
//           foreground: "hsl(var(--muted-foreground))",
//         },
//         popover: {
//           DEFAULT: "hsl(var(--popover))",
//           foreground: "hsl(var(--popover-foreground))",
//         },
//         card: {
//           DEFAULT: "hsl(var(--card))",
//           foreground: "hsl(var(--card-foreground))",
//         },
//       },
//       borderRadius: {
//         lg: `var(--radius)`,
//         md: `calc(var(--radius) - 2px)`,
//         sm: "calc(var(--radius) - 4px)",
//       },
//       fontFamily: {
//         sans: ["var(--font-sans)", ...fontFamily.sans],
//       },
//       keyframes: {
//         "accordion-down": {
//           from: { height: 0 },
//           to: { height: "var(--radix-accordion-content-height)" },
//         },
//         "accordion-up": {
//           from: { height: "var(--radix-accordion-content-height)" },
//           to: { height: 0 },
//         },
//       },
//       animation: {
//         "accordion-down": "accordion-down 0.2s ease-out",
//         "accordion-up": "accordion-up 0.2s ease-out",
//       },
//     },
//   },
//   plugins: [require("tailwindcss-animate")],
// };






















import type { Config } from "tailwindcss"
const { fontFamily } = require("tailwindcss/defaultTheme")

const config: Config = {
  darkMode: ["class"],
  content: ["app/**/*.{ts,tsx}", "components/**/*.{ts,tsx}", "*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "#1A3636",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "#40534C",
          foreground: "hsl(var(--secondary-foreground))",
        },
        tertiary: {
          DEFAULT: "#677D6A",
          foreground: "hsl(var(--tertiary-foreground))",
        },
        accent: {
          DEFAULT: "#D6BD98",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      borderRadius: {
        lg: `var(--radius)`,
        md: `calc(var(--radius) - 2px)`,
        sm: "calc(var(--radius) - 4px)",
      },
      fontFamily: {
        sans: ["var(--font-sans)", ...fontFamily.sans],
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
      screens: {
        "iphone-se": {
          raw: "(min-width: 375px) and (max-width: 375px) and (min-height: 667px) and (max-height: 667px)",
        },
        "iphone-xr": {
          raw: "(min-width: 414px) and (max-width: 414px) and (min-height: 896px) and (max-height: 896px)",
        },
        "iphone-12-pro": {
          raw: "(min-width: 390px) and (max-width: 390px) and (min-height: 844px) and (max-height: 844px)",
        },
        "iphone-14-pro-max": {
          raw: "(min-width: 430px) and (max-width: 430px) and (min-height: 932px) and (max-height: 932px)",
        },
        "pixel-7": { raw: "(min-width: 412px) and (max-width: 412px) and (min-height: 915px) and (max-height: 915px)" },
        "galaxy-s8-plus": {
          raw: "(min-width: 360px) and (max-width: 360px) and (min-height: 740px) and (max-height: 740px)",
        },
        "galaxy-s20-ultra": {
          raw: "(min-width: 412px) and (max-width: 412px) and (min-height: 915px) and (max-height: 915px)",
        },
        "ipad-mini": {
          raw: "(min-width: 768px) and (max-width: 768px) and (min-height: 1024px) and (max-height: 1024px)",
        },
        "ipad-air": {
          raw: "(min-width: 820px) and (max-width: 820px) and (min-height: 1180px) and (max-height: 1180px)",
        },
        "ipad-pro": {
          raw: "(min-width: 1024px) and (max-width: 1024px) and (min-height: 1366px) and (max-height: 1366px)",
        },
        "surface-pro-7": {
          raw: "(min-width: 912px) and (max-width: 912px) and (min-height: 1368px) and (max-height: 1368px)",
        },
        "surface-duo": {
          raw: "(min-width: 540px) and (max-width: 540px) and (min-height: 720px) and (max-height: 720px)",
        },
        "galaxy-z-fold5": {
          raw: "(min-width: 864px) and (max-width: 864px) and (min-height: 1536px) and (max-height: 1536px)",
        },
        "asus-zenbook-fold": {
          raw: "(min-width: 1920px) and (max-width: 1920px) and (min-height: 1080px) and (max-height: 1080px)",
        },
        "galaxy-a51-71": {
          raw: "(min-width: 412px) and (max-width: 412px) and (min-height: 914px) and (max-height: 914px)",
        },
        "nest-hub": {
          raw: "(min-width: 1024px) and (max-width: 1024px) and (min-height: 600px) and (max-height: 600px)",
        },
        "nest-hub-max": {
          raw: "(min-width: 1280px) and (max-width: 1280px) and (min-height: 800px) and (max-height: 800px)",
        },
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}

export default config

