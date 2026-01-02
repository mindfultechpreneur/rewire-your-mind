import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'dark-purple': '#0F0A1F',
        'medium-purple': '#1A1033',
        'surface-purple': '#2D1B4E',
        'deep-purple': '#2D1B69',
        'vivid-violet': '#7C3AED',
        'vivid-pink': '#EC4899',
        'vivid-orange': '#F97316',
        'golden': '#FCD34D',
        'text-secondary': '#A78BFA',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-sunset': 'linear-gradient(135deg, #2D1B69 0%, #7C3AED 25%, #EC4899 50%, #F97316 75%, #FCD34D 100%)',
        'gradient-purple': 'linear-gradient(180deg, #0F0A1F 0%, #1A1033 100%)',
        'gradient-card': 'linear-gradient(135deg, rgba(45, 27, 105, 0.4) 0%, rgba(26, 16, 51, 0.6) 100%)',
        'gradient-button': 'linear-gradient(90deg, #EC4899 0%, #F97316 100%)',
      },
      boxShadow: {
        'glow-purple': '0 0 20px rgba(124, 58, 237, 0.3)',
        'glow-pink': '0 0 20px rgba(236, 72, 153, 0.3)',
      },
    },
  },
  plugins: [],
};

export default config;
