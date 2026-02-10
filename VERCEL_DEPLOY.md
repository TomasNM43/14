# Despliegue en Vercel - San Valentín 💕

## Configuración de Variables de Entorno en Vercel

### Paso 1: Acceder a tu proyecto en Vercel
1. Ve a [https://vercel.com](https://vercel.com)
2. Selecciona tu proyecto

### Paso 2: Configurar Variables de Entorno
1. Ve a **Settings** → **Environment Variables**
2. Agrega la siguiente variable:
   - **Name:** `VITE_API_URL`
   - **Value:** La URL de tu backend en producción (ejemplo: `https://tu-backend.railway.app` o `https://api.tudominio.com`)
   - **Environments:** Selecciona "Production"

### Paso 3: Redeploy
1. Después de agregar la variable de entorno, haz un redeploy
2. Ve a **Deployments** → selecciona el último deployment → **Redeploy**

## Funcionamiento

- **Desarrollo local:** Usa `http://localhost:5000`
- **Producción (Vercel):** Usa la URL configurada en `VITE_API_URL`

## Verificación

Después del deploy, abre la consola del navegador (F12) en tu sitio de producción y deberías ver:
```
Entorno: production
API URL: https://tu-backend-produccion.com
```

## Troubleshooting

Si ves `PLACEHOLDER_API_URL`:
1. Verifica que agregaste la variable `VITE_API_URL` en Vercel
2. Asegúrate de haber hecho redeploy después de agregar la variable
3. Verifica que la variable esté en el environment "Production"
