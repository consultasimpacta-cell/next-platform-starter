export default function manifest() {
    return {
        name: 'Calculadora de Margen',
        short_name: 'Margen',
        description: 'Calcula utilidad, margen y markup desde tu teléfono.',
        start_url: '/',
        display: 'standalone',
        background_color: '#0f172a',
        theme_color: '#0f172a',
        lang: 'es',
        icons: [
            {
                src: '/favicon.svg',
                sizes: 'any',
                type: 'image/svg+xml'
            }
        ]
    };
}
