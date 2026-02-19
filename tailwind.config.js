/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'studio-black': '#0A0A0A', // Studio Black - deep blue-black with subtle warmth
                'canvas-white': '#FAFAF7', // Canvas White - warm off-white
                'direction-red': '#8B5A3C', // Direction Red - muted earthy red with brown undertones
                'process-blue': '#6B7A8A', // Process Blue - desaturated medium blue
                'completion-green': '#7A8B7A', // Completion Green - deep desaturated sage green
                'tenuto-black': '#0A0A0A', // Alias for Studio Black
                'tenuto-white': '#FAFAF7', // Alias for Canvas White
                'tenuto-accent': '#8B5A3C', // Alias for Direction Red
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
