/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                marine: {
                    900: '#0A0F1E',
                    800: '#111827',
                    700: '#1F2937'
                },
                cyan: {
                    glow: '#00BFFF'
                },
                orange: {
                    koi: '#FF6B35',
                    koiglow: '#FF8C42'
                }
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
            backgroundImage: {
                'glass': 'linear-gradient(to bottom right, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.01))',
            }
        },
    },
    plugins: [],
}
