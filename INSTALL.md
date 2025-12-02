# Guía de Instalación Rápida

## Paso 1: Instalar Dependencias

```bash
npm install
```

## Paso 2: Generar Iconos PWA

Tienes dos opciones:

### Opción A: Usando Node.js (Recomendado)

```bash
npm run generate-icons
```

Esto generará automáticamente `icon-192.png` e `icon-512.png` en la carpeta `public/`.

### Opción B: Usando el Generador HTML

1. Abre el archivo `public/generate-icons.html` en tu navegador
2. Haz clic en los botones para generar y descargar los iconos
3. Guarda los archivos descargados en la carpeta `public/` con los nombres:
   - `icon-192.png`
   - `icon-512.png`

### Opción C: Crear Iconos Manualmente

Si prefieres crear tus propios iconos:
- Tamaño: 192x192 píxeles y 512x512 píxeles
- Formato: PNG
- Nombres: `icon-192.png` e `icon-512.png`
- Ubicación: Carpeta `public/`

## Paso 3: Ejecutar en Desarrollo

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:4321`

## Paso 4: Construir para Producción

```bash
npm run build
```

Los archivos generados estarán en `dist/`

## Notas Importantes

- Los iconos son **obligatorios** para que la PWA funcione correctamente
- Sin los iconos, la aplicación funcionará pero no se podrá instalar como PWA
- El endpoint API está configurado para actualizarse cada 60 segundos automáticamente

