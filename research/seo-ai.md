# SEO y visibilidad en respuestas de IA para el blog de Pol Ancochea

Investigación del 19 de diciembre de 2026 · [Sitio](https://pancochea.github.io/) · [Versión auditada](https://github.com/pancochea/pancochea.github.io/tree/ec20d3df08a71e4013f3518d0ac40802c4ab1204)

Documento de trabajo. Mantener esta rama fuera de main. El repositorio es público y esta investigación también puede consultarse en GitHub. Las recomendaciones quedan pendientes de decisión. No se ha modificado la web.

## Decisión editorial y técnica

Con dos artículos en dos idiomas, empezaría por medir el descubrimiento de las cuatro URL y mejorar cómo se presenta cada una. La base estática ya permite leer los artículos completos sin ejecutar JavaScript. La mayor oportunidad editorial es ofrecer algo que merezca atribución. Por ejemplo, quien consulta los resultados de Amazon ya tiene la fuente original. El valor diferencial de Pol es demostrar cómo el crecimiento de AWS altera una métrica aparentemente útil para estimar la sustitución laboral.

Separaría cuatro resultados. Un robot puede acceder a la página, un buscador puede indexarla, un asistente puede citarla y una persona puede visitarla. Cada paso requiere evidencia propia. En esta auditoría solo se ha comprobado el acceso HTTP público y la estructura de las páginas. El volumen de búsquedas, las posiciones, las citas reales y el tráfico quedan sin medir.

## 1. Auditoría en producción

Se hicieron peticiones GET a ambas portadas, los cuatro artículos, robots.txt, los dos RSS, los dos XML del sitemap y varias rutas auxiliares. Se contrastaron el HTML entregado, las cabeceras, las rutas de los feeds y el código de Astro. Se verificaron los destinos de las etiquetas de idioma frente a la pareja esperada en cada URL.

| URL española | URL inglesa | HTTP ES / EN | Canonical propio y hreflang ES/EN | Observación |
|---|---|---|---|---|
| [Inicio](https://pancochea.github.io/) | [Home](https://pancochea.github.io/en/) | 200 / 200 | Sí | La descripción cambia con el artículo más reciente. |
| [Beyond LLMs](https://pancochea.github.io/beyond-llms/) | [Beyond LLMs](https://pancochea.github.io/en/beyond-llms/) | 200 / 200 | Sí | El título en español también está en inglés. Una referencia externa en el cuerpo. |
| [The Amazon Hypothesis](https://pancochea.github.io/the-amazon-hypothesis/) | [The Amazon Hypothesis](https://pancochea.github.io/en/the-amazon-hypothesis/) | 200 / 200 | Sí | El título por sí solo omite empleo e IA. Cinco referencias externas en el cuerpo. |

**Conservar.** Las seis páginas tienen un H1, idioma declarado, canonical absoluto, enlaces recíprocos de idioma con autorreferencia y metadatos de Open Graph. Los cuatro artículos incluyen la firma y la fecha visibles. Cada portada enlaza a los dos textos de su idioma. El [índice del sitemap](https://pancochea.github.io/sitemap-index.xml) lleva a [seis URL](https://pancochea.github.io/sitemap-0.xml). Los RSS [ES](https://pancochea.github.io/rss.xml) y [EN](https://pancochea.github.io/en/rss.xml) tienen dos entradas cada uno en el orden previsto. Mantener las dos traducciones como URL canónicas independientes. Google admite alternancias en el HTML y [no exige duplicarlas en el sitemap](https://developers.google.com/search/docs/specialty/international/localized-versions).

**Acceso.** [robots.txt](https://pancochea.github.io/robots.txt) permite el rastreo general y declara el sitemap. No aparecieron noindex, nosnippet ni X-Robots-Tag restrictivos en las páginas auditadas. La consulta exploratoria `site:pancochea.github.io "The Amazon Hypothesis" OR "Beyond LLMs"` no devolvió resultados en el buscador consultado. Es una muestra puntual del día de publicación. Para determinar el estado real de Google hace falta la [inspección de URL](https://support.google.com/webmasters/answer/9012289) de la propiedad. No se consultaron paneles privados.

**Exposición de fuentes.** La ruta `/_blog/src/content/es/beyond-llms.md` devuelve 200 con tipo text/markdown. El repositorio contiene .nojekyll y Pages publica la raíz de main. Un documento colocado en docs/ o en _blog/ puede tener URL pública aunque no se enlace desde la portada. Las rutas /index.html y /en/index.html también devuelven 200, con canonical hacia sus portadas. Evitar enlaces a estas variantes y a los originales en Markdown. No hay evidencia de que los originales estén indexados. Si aparecen como duplicados, valorar en un proyecto separado publicar exclusivamente el artefacto dist mediante [Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site). [Bloquear el rastreo no equivale a elegir una canónica](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls). Una rama pública tampoco es un espacio confidencial.

## 2. Cambios propuestos por prioridad

| Orden | Cambio | Lugar | Coste relativo | Comprobación |
|---|---|---|---|---|
| P0 | Consultar o verificar la propiedad de prefijo https://pancochea.github.io/ en Search Console y Bing Webmaster Tools. Enviar el sitemap si falta. | Paneles, con autorización | Bajo | Guardar por URL estado, última lectura y canónica elegida. Distinguir descubierta, rastreada e indexada. |
| P1 | Descripciones de inicio estables y títulos de búsqueda localizados. | _blog/src/pages/[...path].astro y frontmatter opcional | Bajo | Revisar HTML de seis URL. Un tercer artículo de prueba no debe cambiar la descripción de inicio. |
| P1 | Situar fuentes junto a cifras y añadir un cálculo reproducible o ejemplo propio por artículo. | _blog/src/content/{es,en}/ | Editorial | Misma evidencia y límites en ambos idiomas. Enlaces al dato concreto. |
| P1 | Identificar autor y fechas de forma coherente. Añadir BlogPosting cuando se acuerde la semántica de fechas. | Plantilla, metadatos y RSS | Medio | Validar JSON-LD y comparar manualmente con firma y fechas visibles. |
| P2 | Enlazar contenidos relacionados cuando exista una conexión concreta. | Markdown o posts.js | Bajo | Enlaces HTML directos, sin cambiar de idioma ni enlazar a la propia página. |
| P2 | Vigilar rendimiento de imágenes y crecimiento del índice. | Plantilla y portada | Bajo | Comparar antes y después en móvil. Conservar visible la primera imagen. Medir antes de introducir carga diferida en las posteriores. |

### Metadatos de prueba

La plantilla utiliza el subtítulo en la descripción del artículo y list[0].description en la portada. La descripción de la portada española empieza por «Cuando un modelo ya resuelve la tarea…». Solo describe Beyond LLMs. Mantendría el nombre del blog, los H1, los títulos editoriales en inglés, las URL y el diseño. Probaría un campo opcional seoTitle que afecte al título HTML y una descripción propia por idioma. El texto introductorio visible debe respaldar las palabras del título.

| Ruta | Título HTML propuesto | Descripción propuesta |
|---|---|---|
| / | Pol Ancochea · IA, ingeniería de software y tecnología | Artículos de opinión de Pol Ancochea sobre inteligencia artificial, sistemas distribuidos y el impacto económico de las decisiones tecnológicas. |
| /en/ | Pol Ancochea · AI, software engineering and technology | Pol Ancochea writes about AI, distributed systems and the economics of technology decisions. |
| /beyond-llms/ | Beyond LLMs · IA en dispositivos y coste de inferencia · Pol Ancochea | Cuándo compensa ejecutar modelos especializados en la propia máquina y cómo influyen la latencia, el coste y la autonomía en el AIoT. |
| /en/beyond-llms/ | Beyond LLMs · On-device AI and inference costs · Pol Ancochea | When does it make sense to run AI locally? A look at latency, inference costs and autonomy in industrial devices. |
| /the-amazon-hypothesis/ | The Amazon Hypothesis · IA y empleo en Amazon · Pol Ancochea | Cómo el crecimiento de AWS distorsiona la facturación por empleado y qué datos permitirían medir la sustitución laboral en Amazon. |
| /en/the-amazon-hypothesis/ | The Amazon Hypothesis · AI and jobs at Amazon · Pol Ancochea | How AWS growth skews revenue per employee and which measures could reveal whether AI is replacing work at Amazon. |

Son hipótesis editoriales sin previsión de tráfico. Google puede generar [títulos](https://developers.google.com/search/docs/appearance/title-link) y [fragmentos](https://developers.google.com/search/docs/appearance/snippet) distintos según la búsqueda. Probar primero descripciones de inicio. Para evaluar títulos, guardar una captura previa y comparar consultas parecidas en el mismo idioma.

### Autoría y fechas

Los artículos están firmados. Si se desea ampliar la identidad del autor sin reactivar el CV, bastaría una página breve por idioma con experiencia relevante verificable, perfil profesional elegido por Pol y artículos. Mantener la nota de uso de IA y la voz del autor. No añadir perfiles sin validar.

El 1 de diciembre que muestra The Amazon Hypothesis corresponde al inicio de su redacción por decisión editorial. El [commit de incorporación](https://github.com/pancochea/pancochea.github.io/commit/5be1cd7e8d72b0b029158e91fd96e739f8fb7cc2) es del 19. El RSS actual utiliza el día 1. Antes de generar datos estructurados, separar fecha editorial y orden de la publicación efectiva. Conservar el orden solicitado. Confirmar la primera publicación pública y distinguir las fechas con etiquetas visibles si se muestran ambas. Reservar dateModified para cambios sustanciales. Evitar asignarle la fecha de cada compilación.

Para las cuatro páginas de artículo se propone BlogPosting, con headline visible, description, inLanguage, URL canónica en mainEntityOfPage, imagen absoluta, author de tipo Person y fechas comprobadas. Usar un identificador de autor estable entre idiomas. Generar los datos desde la misma entrada de Astro. Validar en [Rich Results Test](https://search.google.com/test/rich-results) y con las guías de [artículos](https://developers.google.com/search/docs/appearance/structured-data/article) y [fechas](https://developers.google.com/search/docs/appearance/publication-dates). Esta mejora ayuda a describir la página. Su efecto en citas se desconoce.

## 3. Visibilidad en respuestas de IA

| Sistema | Evidencia y decisión |
|---|---|
| Google AI Overviews y AI Mode | La [guía de Google](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) exige elegibilidad para indexación y fragmentos. Google ignora llms.txt. No recomienda fragmentar los textos ni exige un esquema especial para IA. |
| ChatGPT Search | [OpenAI](https://developers.openai.com/api/docs/bots) separa OAI-SearchBot para búsqueda, GPTBot para entrenamiento y ChatGPT-User para acciones iniciadas por usuarios. Mantener acceso a búsqueda. Decidir la política de entrenamiento por separado. |
| Bing y Copilot | En [AI Performance](https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/) comprobar páginas citadas y consultas de apoyo. [Las métricas por tema e intención](https://blogs.bing.com/search/2026/6/New-AI-Visibility-Insights-in-Bing-Webmaster-Tools-Intents-Topics-Citation-Share-Compare/) permiten estudiar cobertura sin confundir cita con posición. |
| Claude y Perplexity | [Claude-SearchBot](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler) y [PerplexityBot](https://docs.perplexity.ai/guides/bots) tienen acceso según robots.txt. El permiso no demuestra visitas ni inclusión en respuestas. |

Conservar las reglas actuales. Evitar duplicar el blog para robots, generar páginas masivas de preguntas, comprar menciones o insertar instrucciones dirigidas a asistentes. El trabajo de [Aggarwal et al. sobre GEO](https://arxiv.org/abs/2311.09735) evalúa intervenciones en un entorno experimental. Sus resultados no predicen un porcentaje de mejora en este sitio.

### Dos aportaciones que pueden citarse

- Amazon. Anclar la [fuente trimestral](https://ir.aboutamazon.com/news-release/news-release-details/2026/Amazon-com-Announces-Third-Quarter-Results/) a la tabla. Mostrar (45.984 − 33.006) / (201.944 − 180.169) = 59,6 %. Es la parte del incremento de ventas atribuible a AWS, no una estimación del porcentaje de empleo sustituido por IA. La plantilla excluye temporales y contratistas. Conectar DeepFleet con el apartado sobre dispositivos de Beyond LLMs sin atribuirle ejecución local no documentada.
- Beyond LLMs. Vincular el [benchmark de Skydive](https://openai.com/index/meet-skydive/) al párrafo con las cifras. Contrastar el tiempo de respuesta de una interacción con la duración de la tarea. Usar un ejemplo hipotético de varios pasos en serie para separar latencia de red y coste de inferencia. Mantener explícita la hipótesis personal sobre AIoT. Evitar presentar una generalización del benchmark como resultado medido.

## 4. Protocolo de medición

Guardar línea base por fecha, URL, país e idioma. Revisar a los 7 días el descubrimiento y a los 28 y 56 días las impresiones y las citas. Con volumen bajo, publicar internamente recuentos y denominadores. Un sitio nuevo carece de histórico comparable. Anotar cambios simultáneos antes de atribuir efectos.

1. Search Console. Exportar clics, impresiones, CTR y posición en búsqueda web por página y consulta. Separar marca de consultas temáticas. Consultar el [informe de IA generativa](https://developers.google.com/search/blog/2026/12/search-generative-ai-insights) si está disponible en la propiedad. Registrar grupos, cuota de impresiones, clics y CTR. Evitar sumar informes solapados.
2. Bing. Registrar citas y páginas citadas por tema. No mezclar los denominadores de proveedores distintos.
3. Observación manual. Ejecutar las consultas siguientes en sesiones nuevas con búsqueda web activa, mismo país, idioma y configuración, tres veces por motor y corte. Registrar fecha, producto, versión visible, pregunta, si hubo búsqueda, URL citada, pasaje respaldado y exactitud. Separar una mera mención de una cita enlazada. Contar respuestas con enlace al artículo correcto / respuestas válidas con búsqueda. Registrar fallos por separado. Es un panel exploratorio y no una cuota de mercado.
4. Si hay analítica autorizada, observar visitas derivadas y conservar la atribución disponible. Una respuesta citada puede no producir visitas. Una sesión sin referente conocido tampoco permite atribuirla a IA.

| Intención | ES | EN |
|---|---|---|
| Medición laboral | ¿Cómo medir si la IA sustituye empleo en Amazon cuando AWS crece más rápido? | How can we measure AI job displacement at Amazon when AWS grows faster? |
| Métrica financiera | ¿Por qué puede engañar la facturación por empleado de Amazon? | Why can Amazon’s revenue per employee be misleading? |
| Decisión de arquitectura | ¿Cuándo compensa ejecutar un modelo en una máquina industrial en lugar de la nube? | When should an industrial machine run an AI model locally instead of in the cloud? |
| Latencia | ¿Cómo afecta la latencia a un agente que realiza acciones consecutivas? | How does latency affect an agent performing sequential actions? |
| Control de marca, medir aparte | ¿Qué hipótesis plantea Pol Ancochea sobre Amazon y el empleo? | What is Pol Ancochea’s hypothesis about Amazon and employment? |

## 5. Control antes de desplegar

Compilar con Node 24, verificar las seis páginas y ambas traducciones, validar las URL de imágenes, comprobar los feeds y comparar el sitemap. Revisar que los enlaces editoriales permanezcan en su idioma y que ningún borrador aparezca en la salida. Verificar nuevamente en producción. Si se aplican las medidas, mantener esta auditoría como foto previa al cambio.
