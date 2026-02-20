
/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                // TRUE Analogue Warmth Palette (Visibly Warm)
                // Replacing 'studio-black' (#1C1917) with Deep Espresso (#231F1E)
                // Replacing 'tenuto-white' (#E7E5E4) with Vintage Parchment (#E6DFD6)

                'studio-black': '#231F1E',
                'studio-surface': '#2E2927',
                'studio-text': '#E6DFD6',
                'studio-subtext': '#A8A29E',
                'studio-accent': '#C6A992',

                // Mapping to Semantic Names
                'tenuto-black': '#231F1E', // Visibly warm black
                'tenuto-surface': '#2E2927', // Lighter warm surface
                'tenuto-white': '#E6DFD6', // Creamy parchment
                'tenuto-gray': '#9D968E', // Warm gray
                'tenuto-accent': '#C6A992', // Muted copper
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                serif: ['Crimson Text', 'serif'],
                mono: ['JetBrains Mono', 'monospace'],
            },
            backgroundImage: {
                'noise': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.05'/%3E%3C/svg%3E\")",
            },
            animation: {
                'slow-pan': 'pan 20s linear infinite',
                'fade-in': 'fadeIn 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards',
            },
            keyframes: {
                pan: {
                    '0%': { backgroundPosition: '0% 50%' },
                    '100%': { backgroundPosition: '100% 50%' },
                },
                fadeIn: {
                    '0%': { opacity: '0', transform: 'translateY(10px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                }
            }
        },
    },
    plugins: [],
}
