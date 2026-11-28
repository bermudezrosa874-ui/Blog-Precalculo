/**
 * Configuración central del sitio.
 * Todo lo que la autora deba cambiar después (título, recursos externos, etc.) vive aquí.
 */
export const siteConfig = {
  /** NOMBRE PROVISIONAL: modificar solo aquí. */
  title: 'Más Allá de la Trigonometría',
  /** El título se parte en dos líneas en la portada (primera línea en cursiva). */
  titleLines: ['Más Allá de la', 'Trigonometría'] as const,
  titleIsProvisional: true,

  /** Rótulo discreto de la barra superior. */
  barTitle: 'Blog Educativo de Trigonometría',

  /** Eslogan DEFINITIVO. No modificar ni variar. */
  slogan: 'Comprender las matemáticas es descubrir nuevas formas de interpretar el mundo.',

  /** Recursos externos todavía no aportados: null = «pendiente», sin inventar nada. */
  video: { src: null as string | null, poster: null as string | null },
  /** URL exacta de la infografía web publicada en Vercel (pendiente de confirmar). */
  infographicUrl: null as string | null,

  /** Texto de la videoteca (se muestra cuando exista `video.src`). */
  videoInfo: { title: 'Video educativo', description: '' },

  /**
   * Autores: la autora incorpora aquí nombres, presentaciones y frases reales.
   * `photo`: ruta a una imagen (p. ej. importada desde src/assets); null = avatar académico.
   */
  authors: [1, 2, 3, 4, 5].map((n) => ({
    name: `Integrante ${n}`,
    bio: null as string | null,
    quote: null as string | null,
    photo: null as string | null,
  })),
}
