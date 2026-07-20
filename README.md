# Web personal de Pol Ancochea

CV virtual estático, sin frameworks, dependencias ni proceso de compilación. Está preparado para publicarse directamente en GitHub Pages.

## Estructura

- `index.html`: portada y presentación.
- `profesional.html`: trayectoria profesional con timeline navegable.
- `proyectos.html`: formación, docencia y proyectos musicales.
- `styles.css`: diseño, responsive y animaciones.
- `script.js`: menú móvil, revelado al hacer scroll y timeline orgánico.

## Ver en local

Puedes abrir `index.html` directamente o servir la carpeta con:

```powershell
py -m http.server 8000
```

Después visita `http://localhost:8000`.

## Publicar en GitHub Pages

1. Sube estos archivos a un repositorio de GitHub.
2. En **Settings → Pages**, elige **Deploy from a branch**.
3. Selecciona la rama principal y la carpeta `/ (root)`.
4. Guarda. GitHub mostrará la URL pública cuando termine el despliegue.

Todas las rutas son relativas, por lo que funcionan tanto en un sitio de usuario (`usuario.github.io`) como en un sitio de proyecto (`usuario.github.io/repositorio`).

## Dominio propio

Sí, GitHub Pages admite dominios personalizados y HTTPS. Cuando tengas el dominio:

1. Añádelo en **Settings → Pages → Custom domain**.
2. Configura los registros DNS que indique GitHub.
3. Si publicas desde una rama, GitHub creará un archivo `CNAME` en la raíz. También puedes crearlo manualmente con una sola línea, por ejemplo `www.tudominio.com`.
4. Activa **Enforce HTTPS** cuando esté disponible.

No se incluye todavía un `CNAME` porque falta decidir el dominio.

## Contenido pendiente de validar

- URL directa del perfil de LinkedIn.
- URL exacta de TDXS en Spotify; de momento el botón abre una búsqueda por artista y tema.
- URL de GitHub o una versión actualizada del CV descargable, si se quieren publicar.

El teléfono, la fecha de nacimiento y la dirección completa del PDF se han omitido intencionadamente porque el sitio será público.

## Logotipos

Los logotipos se usan únicamente para identificar las empresas de la trayectoria profesional y pertenecen a sus respectivos titulares. Los recursos proceden de las páginas oficiales de Red Points y Starlab, de archivos públicos de Wikimedia Commons para UAB, Mediapro, Novartis y Hewlett-Packard, y del material proporcionado por Pol para Scytl. SEUBA y Domicili@ se muestran como nombres tipográficos porque no se encontró un recurso oficial estable.
