import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./frontend/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brand Orange 색상 변수
        'brand': {
          50: '#FFF5ED',
          100: '#FFE8D4',
          200: '#FFCDA8',
          300: '#FFAA72',
          400: '#FE7C39',
          500: '#FD5108',
        },
        // Brand Grey 색상 변수
        'brand-grey': {
          50: '#F5F7F8',
          100: '#EEEFF1',
          200: '#DFE3E6',
          300: '#CBD1D6',
          400: '#B5BCC4',
          500: '#A1A8B3',
        },
        // Limited use 색상 변수
        'tangerine': '#FF9F00',
        'red': '#FA143C',
        'rose': '#F05596',
      },
      fontFamily: {
        'pretendard': ['Pretendard', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'sans-serif'],
        'helvetica': ['Helvetica', 'Helvetica Neue', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
