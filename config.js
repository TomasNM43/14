// Configuración de la aplicación
// Este archivo detecta automáticamente si estamos en desarrollo o producción
// En Vercel, la variable VITE_API_URL se inyecta automáticamente desde las variables de entorno

const config = {
    development: {
        apiUrl: 'http://localhost:5000'
    },
    production: {
        // Esta variable será reemplazada por Vercel durante el build
        // Configura VITE_API_URL en las variables de entorno de Vercel
        apiUrl: process.env.VITE_API_URL || 'PLACEHOLDER_API_URL'
    }
};

// Detectar el entorno (si está en localhost es desarrollo, sino producción)
const isLocalhost = window.location.hostname === 'localhost' || 
                    window.location.hostname === '127.0.0.1' ||
                    window.location.hostname === '';

const environment = isLocalhost ? 'development' : 'production';

// Exportar la configuración del entorno actual
window.APP_CONFIG = {
    apiUrl: config[environment].apiUrl,
    environment: environment
};

console.log(`Entorno: ${environment}`);
console.log(`API URL: ${window.APP_CONFIG.apiUrl}`);
