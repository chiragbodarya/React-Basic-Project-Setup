import { defineConfig } from '@tailwindcss/vite'

export default defineConfig({
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class', // Enable class-based dark mode
  theme: {
    extend: {
      colors: {
        // White, Black, Navy Blue theme colors
        primary: '#000000',     // Black in light mode, White in dark mode
        secondary: '#ffffff',   // White in light mode, Black in dark mode
        background: '#ffffff',  // White background in light mode, Black in dark mode
        surface: '#f8f9fa',     // Light gray in light mode, Dark gray in dark mode
        muted: '#6b7280',       // Gray text in light mode, Light gray in dark mode
        border: '#e5e7eb',      // Light border in light mode, Dark border in dark mode
        accent: '#1e3a8a',      // Navy blue accent color
        success: '#10b981',     // Green success color (same in both modes)
        warning: '#f59e0b',     // Orange warning color (same in both modes)
        error: '#ef4444',       // Red error color (same in both modes)
      },
      // Custom utility classes
      backgroundImage: {
        'gradient-theme': 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%)',
      },
      // Custom spacing
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
      },
      // Custom animations
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'theme-transition': 'themeTransition 0.3s ease-in-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        themeTransition: {
          '0%': { opacity: '0.8' },
          '100%': { opacity: '1' },
        },
      },
      // Custom box shadows
      boxShadow: {
        'theme': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        'theme-dark': '0 4px 6px -1px rgba(255, 255, 255, 0.1), 0 2px 4px -1px rgba(255, 255, 255, 0.06)',
        'theme-lg': '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
        'theme-lg-dark': '0 10px 15px -3px rgba(255, 255, 255, 0.1), 0 4px 6px -2px rgba(255, 255, 255, 0.05)',
      }
    },
  },
  plugins: [
    // Custom plugin for automatic theme switching
    function({ addUtilities, theme, addVariant }) {
      // Add CSS custom properties for theme switching
      const themeColors = {
        '--color-primary': theme('colors.primary'),
        '--color-secondary': theme('colors.secondary'),
        '--color-background': theme('colors.background'),
        '--color-surface': theme('colors.surface'),
        '--color-muted': theme('colors.muted'),
        '--color-border': theme('colors.border'),
        '--color-accent': theme('colors.accent'),
        '--color-success': theme('colors.success'),
        '--color-warning': theme('colors.warning'),
        '--color-error': theme('colors.error'),
      }

      const newUtilities = {
        // Root theme variables
        ':root': themeColors,
        
        // Dark mode overrides
        '.dark': {
          '--color-primary': theme('colors.secondary'),
          '--color-secondary': theme('colors.primary'),
          '--color-background': theme('colors.primary'),
          '--color-surface': '#1a1a1a',
          '--color-muted': '#9ca3af',
          '--color-border': '#374151',
          '--color-accent': '#3b82f6', // Lighter navy blue for dark mode
        },

        // Theme transition utility
        '.theme-transition': {
          transition: 'all 0.3s ease-in-out',
        },

        // Custom shadow utilities
        '.shadow-theme': {
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        },
        '.dark .shadow-theme': {
          boxShadow: '0 4px 6px -1px rgba(255, 255, 255, 0.1), 0 2px 4px -1px rgba(255, 255, 255, 0.06)',
        },
        '.shadow-theme-lg': {
          boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
        },
        '.dark .shadow-theme-lg': {
          boxShadow: '0 10px 15px -3px rgba(255, 255, 255, 0.1), 0 4px 6px -2px rgba(255, 255, 255, 0.05)',
        },
      }
      addUtilities(newUtilities)
    }
  ],
})
