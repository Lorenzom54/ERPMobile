# Panel de Trabajadores - PWA

Aplicación web PWA desarrollada con Astro que muestra trabajadores activos en tiempo real, actualizándose automáticamente cada 60 segundos.

## 🚀 Características

- ✅ PWA completamente funcional (instalable en móviles)
- ✅ Actualización automática cada 60 segundos
- ✅ Diseño optimizado para móviles
- ✅ Animación de carga durante actualizaciones
- ✅ Service Worker configurado para funcionamiento offline
- ✅ Interfaz limpia y moderna

## 📋 Requisitos Previos

- Node.js 18+ y npm/pnpm/yarn

## 🛠️ Instalación

1. Instalar dependencias:
```bash
npm install
```

2. Generar iconos PWA (requiere ImageMagick o herramienta similar):
   - Los iconos deben estar en formato PNG de 192x192 y 512x512 píxeles
   - Colócalos en la carpeta `public/` como `icon-192.png` e `icon-512.png`
   - Puedes usar el archivo `icon.svg` como base y convertirlo a PNG

   **Opción rápida con Node.js:**
   ```bash
   # Instalar sharp para convertir SVG a PNG
   npm install --save-dev sharp
   ```
   
   Luego ejecuta este script (crear `scripts/generate-icons.js`):
   ```javascript
   const sharp = require('sharp');
   const fs = require('fs');
   
   const svg = fs.readFileSync('public/icon.svg');
   
   sharp(svg)
     .resize(192, 192)
     .png()
     .toFile('public/icon-192.png');
   
   sharp(svg)
     .resize(512, 512)
     .png()
     .toFile('public/icon-512.png');
   ```

## 🏃 Desarrollo

Ejecutar en modo desarrollo:
```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:4321`

## 📦 Construcción para Producción

```bash
npm run build
```

Los archivos generados estarán en la carpeta `dist/`

## 🔧 Configuración

### Endpoint API

El endpoint se encuentra configurado en `src/pages/index.astro`:
```javascript
const API_URL = 'https://detra-scary-sibilantly.ngrok-free.dev/webhook/ErpAPP';
```

### Intervalo de Actualización

El intervalo de actualización está configurado en 60 segundos (60000ms). Puedes modificarlo en:
```javascript
const UPDATE_INTERVAL = 60000; // Cambiar este valor
```

## 📱 Instalación como PWA

1. Abre la aplicación en un navegador móvil (Chrome, Safari, etc.)
2. Busca la opción "Añadir a pantalla de inicio" o "Instalar aplicación"
3. La aplicación se instalará y funcionará como una app nativa

## 🎨 Personalización

Los colores y estilos se pueden modificar en `src/styles/global.css` mediante las variables CSS:
- `--primary-color`: Color principal
- `--primary-dark`: Color primario oscuro
- `--background`: Color de fondo
- `--text-primary`: Color del texto principal

## 📄 Estructura del Proyecto

```
├── public/
│   ├── icon.svg          # Icono SVG base
│   ├── icon-192.png      # Icono 192x192 (generar)
│   └── icon-512.png      # Icono 512x512 (generar)
├── src/
│   ├── pages/
│   │   └── index.astro   # Página principal
│   └── styles/
│       └── global.css    # Estilos globales
├── astro.config.mjs      # Configuración de Astro y PWA
├── package.json
└── tsconfig.json
```

## 🔍 Campos de Datos

La aplicación espera recibir un JSON con el siguiente formato:
```json
[
  {
    "nombre": "Nombre del trabajador",
    "nOrden": "10516",
    "obraName": "Nombre de la obra"
  }
]
```

Los campos se mapean a:
- **Nombre**: Campo `nombre`
- **Nº Orden**: Campo `nOrden`
- **Obra**: Campo `obraName` (puede ser null)

## 🐛 Solución de Problemas

### Los iconos no aparecen
- Asegúrate de que los archivos `icon-192.png` e `icon-512.png` existen en `public/`
- Verifica que los archivos son PNG válidos

### El Service Worker no funciona
- Asegúrate de construir el proyecto con `npm run build`
- Verifica que estás usando HTTPS o localhost (requerido para Service Workers)

### Los datos no se actualizan
- Verifica la consola del navegador para errores
- Comprueba que el endpoint API es accesible
- Verifica la configuración CORS del endpoint

## 📝 Licencia

Este proyecto es de uso interno.

