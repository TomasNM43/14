// Script de build para Vercel
// Este script reemplaza las variables de entorno en config.js durante el deploy

const fs = require('fs');
const path = require('path');

// Leer la variable de entorno de Vercel
const apiUrl = process.env.VITE_API_URL || process.env.API_URL;

if (!apiUrl) {
    console.error('⚠️  ADVERTENCIA: No se encontró VITE_API_URL en las variables de entorno de Vercel');
    console.error('Por favor, configura VITE_API_URL en tu proyecto de Vercel');
    process.exit(1);
}

// Leer el archivo config.js
const configPath = path.join(__dirname, 'config.js');
let configContent = fs.readFileSync(configPath, 'utf8');

// Reemplazar el placeholder con la URL real
configContent = configContent.replace('PLACEHOLDER_API_URL', apiUrl);

// Escribir el archivo actualizado
fs.writeFileSync(configPath, configContent, 'utf8');

console.log('✅ Configuración actualizada exitosamente');
console.log(`   API URL: ${apiUrl}`);
