/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './app/**/*.{js,jsx}',
    './src/**/*.{js,jsx}',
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
        border: "var(--color-border)", /* subtle-border */
        input: "var(--color-input)", /* surface-elevation */
        ring: "var(--color-ring)", /* electric-cyan */
        background: "var(--color-background)", /* content-canvas */
        foreground: "var(--color-foreground)", /* white */
        primary: {
          DEFAULT: "var(--color-primary)", /* deep-space-navy */
          foreground: "var(--color-primary-foreground)", /* white */
        },
        secondary: {
          DEFAULT: "var(--color-secondary)", /* surface-elevation */
          foreground: "var(--color-secondary-foreground)", /* white */
        },
        destructive: {
          DEFAULT: "var(--color-destructive)", /* clear-concern-red */
          foreground: "var(--color-destructive-foreground)", /* white */
        },
        muted: {
          DEFAULT: "var(--color-muted)", /* interactive-elements */
          foreground: "var(--color-muted-foreground)", /* text-secondary */
        },
        accent: {
          DEFAULT: "var(--color-accent)", /* electric-cyan */
          foreground: "var(--color-accent-foreground)", /* deep-space-navy */
        },
        popover: {
          DEFAULT: "var(--color-popover)", /* interactive-elements */
          foreground: "var(--color-popover-foreground)", /* white */
        },
        card: {
          DEFAULT: "var(--color-card)", /* surface-elevation */
          foreground: "var(--color-card-foreground)", /* white */
        },
        success: {
          DEFAULT: "var(--color-success)", /* gaming-victory-green */
          foreground: "var(--color-success-foreground)", /* deep-space-navy */
        },
        warning: {
          DEFAULT: "var(--color-warning)", /* attention-amber */
          foreground: "var(--color-warning-foreground)", /* deep-space-navy */
        },
        error: {
          DEFAULT: "var(--color-error)", /* clear-concern-red */
          foreground: "var(--color-error-foreground)", /* white */
        },
        surface: {
          DEFAULT: "var(--color-surface)", /* interactive-elements */
          foreground: "var(--color-surface-foreground)", /* white */
        },
        // Gaming-specific brand colors
        'gaming-accent': "var(--color-gaming-accent)", /* gaming-victory-green */
        'conversion-cta': "var(--color-conversion-cta)", /* attention-amber */
        'trust-signal': "var(--color-trust-signal)", /* electric-cyan */
        'text-primary': "var(--color-text-primary)", /* white */
        'text-secondary': "var(--color-text-secondary)", /* text-secondary */
        'text-muted': "var(--color-text-muted)", /* muted-blue-gray */
      },
      fontFamily: {
        'inter': ['Inter', 'sans-serif'],
        'gaming': ['JetBrains Mono', 'monospace'],
        'mono': ['JetBrains Mono', 'monospace'],
      },
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1rem' }],
        'sm': ['0.875rem', { lineHeight: '1.25rem' }],
        'base': ['1rem', { lineHeight: '1.5rem' }],
        'lg': ['1.125rem', { lineHeight: '1.75rem' }],
        'xl': ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
        '5xl': ['3rem', { lineHeight: '1' }],
        '6xl': ['3.75rem', { lineHeight: '1' }],
        '7xl': ['4.5rem', { lineHeight: '1' }],
        '8xl': ['6rem', { lineHeight: '1' }],
        '9xl': ['8rem', { lineHeight: '1' }],
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      boxShadow: {
        'gaming': '0 4px 20px rgba(0, 212, 255, 0.1)',
        'gaming-hover': '0 8px 32px rgba(0, 212, 255, 0.15)',
        'gaming-intense': '0 12px 40px rgba(0, 212, 255, 0.2)',
        'card': '0 4px 20px rgba(10, 14, 26, 0.1)',
        'card-hover': '0 8px 40px rgba(10, 14, 26, 0.15)',
        'modal': '0 8px 40px rgba(10, 14, 26, 0.3)',
      },
      animation: {
        'pulse-glow': 'pulse-glow 2s infinite',
        'slide-in-right': 'slide-in-right 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
        'holographic': 'holographic-shift 3s ease infinite',
        'neural-dash': 'dash 2s linear infinite',
        'security-pulse': 'security-pulse 1.5s ease-in-out infinite',
        'float': 'float 3s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': {
            boxShadow: '0 0 10px rgba(0, 212, 255, 0.3)',
          },
          '50%': {
            boxShadow: '0 0 20px rgba(0, 212, 255, 0.6)',
          },
        },
        'slide-in-right': {
          'from': {
            transform: 'translateX(100%)',
            opacity: '0',
          },
          'to': {
            transform: 'translateX(0)',
            opacity: '1',
          },
        },
        'holographic-shift': {
          '0%': {
            backgroundPosition: '0% 50%',
          },
          '50%': {
            backgroundPosition: '100% 50%',
          },
          '100%': {
            backgroundPosition: '0% 50%',
          },
        },
        'dash': {
          'to': {
            strokeDashoffset: '-10',
          },
        },
        'security-pulse': {
          '0%, 100%': {
            opacity: '1',
            transform: 'scale(1)',
          },
          '50%': {
            opacity: '0.7',
            transform: 'scale(1.05)',
          },
        },
        'float': {
          '0%, 100%': {
            transform: 'translateY(0px)',
          },
          '50%': {
            transform: 'translateY(-10px)',
          },
        },
        'glow': {
          'from': {
            textShadow: '0 0 10px rgba(0, 212, 255, 0.5)',
          },
          'to': {
            textShadow: '0 0 20px rgba(0, 212, 255, 0.8)',
          },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
      transitionTimingFunction: {
        'gaming': 'cubic-bezier(0.4, 0, 0.2, 1)',
        'spring': 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
      },
      transitionDuration: {
        '400': '400ms',
      },
    },
  },
  plugins: [
    require("tailwindcss-animate"),
  ],
}