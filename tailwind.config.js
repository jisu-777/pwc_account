/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
    './*.{js,ts,jsx,tsx,mdx}',
  ],
  prefix: "",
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
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        // Brand Orange 색상 패밀리 추가 (기본 orange와 구분)
        brand: {
          50: "#FFF5ED",   // 가장 밝은 오렌지
          100: "#FFE8D4",  // 매우 밝은 오렌지
          200: "#FFCDA8",  // 밝은 오렌지
          300: "#FFAA72",  // 중간 밝은 오렌지
          400: "#FE7C39",  // 중간 오렌지
          500: "#FD5108",  // 핵심 오렌지 (core orange)
          600: "#E64700",  // 어두운 오렌지
        },
        // Brand Grey 색상 패밀리 추가 (기본 grey와 구분)
        brandGrey: {
          25: "#F8F9FA",   // 가장 밝은 회색 (25)
          50: "#F5F7F8",   // 가장 밝은 회색
          75: "#F2F4F5",   // 50과 100 사이 중간 회색
          100: "#EEEFF1",  // 매우 밝은 회색
          200: "#DFE3E6",  // 밝은 회색
          300: "#CBD1D6",  // 중간 밝은 회색
          400: "#B5BCC4",  // 중간 회색
          500: "#A1A8B3",  // 어두운 회색
          600: "#8A929C",  // 더 어두운 회색
          700: "#6B7280",  // 진한 회색
          800: "#4B5563",  // 매우 진한 회색
          900: "#374151",  // 가장 진한 회색
        },
        // Limited use 색상들 추가
        tangerine: "#FF9F00",  // 탄제린 (일러스트레이션용)
        red: "#FA143C",        // 빨강 (일러스트레이션용)
        rose: "#F05596",       // 로즈 (일러스트레이션용)
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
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
    },
  },
  plugins: [],
}

