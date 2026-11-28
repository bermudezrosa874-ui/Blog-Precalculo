# Más Allá de la Trigonometría — blog educativo

Blog interactivo sobre la **ley del seno** y la **ley del coseno**. Construido con React, Vite, TypeScript, Tailwind CSS y KaTeX.

> El nombre del sitio es **provisional**. Se cambia en un solo lugar: `src/config/siteConfig.ts`.

## Cómo ejecutarlo

```bash
cd blog
npm install
npm run dev        # servidor de desarrollo (http://localhost:5173)
npm run build      # comprobación de tipos + compilación de producción en dist/
npm test           # pruebas automáticas
```

## Qué contiene

| Sección | Qué hay |
|---|---|
| Portada (`/`) | Portada universitaria, sola, ajustada a la ventana. |
| Inicio | Bienvenida, descripción, objetivos y tarjeta «Explora nuestro blog». |
| Contenido teórico | Las 4 unidades y las 33 lecciones (la Unidad 1 tiene 4 subtemas), una por vista. |
| Recursos educativos | Videoteca, Infografía interactiva y Material complementario (guía de fórmulas con PDF real y diagramas interactivos). |
| Ejercicios y problemas | Tres categorías con ejemplos resueltos y «Inténtalo tú» (dos oportunidades ocultas). |
| Evaluación | 10 actividades aleatorias, explicación inmediata, resultados y frases motivadoras. |
| Autores | Cinco tarjetas (2 + 2 + 1), editables. |
| Referencias bibliográficas | Lista APA 7 generada solo con las fuentes que alguna lección cita. |

## Cómo personalizarlo

Todo lo que cambia con el tiempo está en `src/config/siteConfig.ts`:

- **Título del sitio:** `title` y `titleLines`.
- **Autores:** el arreglo `authors` (nombre, presentación `bio`, frase `quote` y `photo`). Mientras `bio`/`quote` sean `null` se muestra «pendiente de incorporar». Para una foto, importa la imagen desde `src/assets` y asígnala a `photo`.
- **Video:** `video.src` (archivo MP4 o URL) y `video.poster`. Sin `src`, el botón «Reproducir video» queda deshabilitado y se explica por qué. Los textos están en `videoInfo`.
- **Infografía (página web en Vercel):** `infographicUrl`. Sin URL se muestra «pendiente de enlace». Con URL se incrusta con `iframe` y se ofrece «Abrir infografía en pantalla completa». Si el sitio de la infografía prohíbe ser incrustado (`X-Frame-Options` / `frame-ancestors`), el `iframe` quedará en blanco: verifícalo con la URL real.

### Bibliografía

1. Verifica la fuente en su página oficial.
2. Añádela a `src/content/sources.ts` (formato APA 7; `*así*` marca la cursiva).
3. Cítala desde la lección con `cites: ['id']`.

La página «Referencias bibliográficas» se genera sola a partir de esas citas, y una prueba falla si hay una fuente registrada que ninguna lección usa.

### Lecciones y ejercicios

- Lecciones: `src/content/theory/unit1.ts` … `unit4.ts`. Los números de los ejemplos se calculan con el motor matemático.
- Generador de ejercicios: `src/exercises/problems.ts` (plantillas).
- Banco de la evaluación: `src/evaluation/questions.ts` y `src/evaluation/quotes.ts`.
- Motor matemático: `src/math/geometry.ts`.

## Pruebas

`npm test` ejecuta, entre otras:

- Motor matemático (ley del seno, del coseno, caso SSA con 0, 1 y 2 soluciones).
- 14 plantillas de ejercicios × 300 variantes: cada problema es un triángulo válido y su respuesta coincide con el cálculo.
- Evaluación: sesiones de exactamente 10 actividades, sin repeticiones, y verificación matemática independiente de las respuestas.
- Contenido: las 33 lecciones existen con el título del menú, todo el TeX es válido y las bibliografías son coherentes.

## Pendiente de archivos o decisiones de la autora

- URL de la infografía publicada en Vercel.
- Video educativo.
- Datos reales de los cinco autores (y fotografías, si las desean).
- Nombre definitivo del blog.
- Lecturas académicas de apoyo (en «Material complementario»): se incorporarán solo cuando se verifiquen.
