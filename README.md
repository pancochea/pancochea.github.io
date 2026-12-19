# Me apetece escribir cosas para quien le apetezca leerlas

[Blog de Pol Ancochea](https://pancochea.github.io/). GitHub Pages sirve la raíz de main. La web anterior y el CV se conservan únicamente en la rama [cv-original](https://github.com/pancochea/pancochea.github.io/tree/cv-original), fuera de la publicación de Pages. Los archivos del repositorio son públicos.

## Publicar

1. Crea un Markdown en `_blog/src/content/es/` y su traducción con el mismo nombre en `_blog/src/content/en/`. Usa el artículo existente como plantilla, con fecha ISO y portada en `_blog/public/`. El nombre del archivo determina la URL.
2. Para revisar el resultado localmente con Node 24, ejecuta `cd _blog && npm ci && npm run dev`.
3. Sube los cambios a main. El workflow Rebuild blog genera el HTML, los RSS y el sitemap. Comprueba el despliegue de Pages en Actions.

Para publicar manualmente, ejecuta `cd _blog && npm ci && npm run build && node publish.mjs` desde la raíz y sube los archivos generados junto con las fuentes. Si retiras un artículo, elimina también los directorios estáticos de sus dos versiones antes de subir los cambios.
