import edwinPhoto from '../assets/team/edwin-camilo-caicedo.jpg'
import edwinFull from '../assets/team/edwin-camilo-caicedo-completa.jpg'
import josePhoto from '../assets/team/jose-gabriel-martinez.jpg'
import joseFull from '../assets/team/jose-gabriel-martinez-completa.jpg'
import rosaPhoto from '../assets/team/rosalinda-bermudez.jpg'
import rosaFull from '../assets/team/rosalinda-bermudez-completa.jpg'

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
  infographicUrl: 'https://precalculo-psi.vercel.app/' as string | null,

  /** Texto de la videoteca (se muestra cuando exista `video.src`). */
  videoInfo: { title: 'Video educativo', description: '' },

  /**
   * Integrantes del equipo (se muestran en Inicio → «Conoce a nuestro equipo»).
   * `photo`: foto recortada al rostro; `photoFull`: foto completa que se abre al tocarla. null = avatar académico.
   */
  authors: [
    {
      name: 'Edwin Camilo Caicedo',
      bio: '¡Hola a todos! Mi nombre es Edwin Camilo Caicedo. Trabajo en seguridad privada desde hace 10 años y actualmente estudio Licenciatura en Matemáticas. Siempre me ha apasionado comprender la lógica de los números y descubrir cómo enseñarlos de una manera clara y cercana, para ayudar a otros a perder el miedo a esta materia.',
      quote: 'Enseñar es el arte de dejar huella en los demás',
      photo: edwinPhoto as string | null,
      photoFull: edwinFull as string | null,
    },
    {
      name: 'José Gabriel Martínez Lengua',
      bio: 'Hola, mi nombre es José Gabriel Martínez Lengua y actualmente estudio la Licenciatura en Matemáticas en la Universidad Nacional Abierta y a Distancia (UNAD). Me apasiona el aprendizaje de las matemáticas y su aplicación en la resolución de problemas de la vida cotidiana. Considero que esta disciplina fortalece el pensamiento lógico, la creatividad y la capacidad de análisis, por lo que disfruto seguir ampliando mis conocimientos en esta área.',
      quote:
        'Las matemáticas no solo enseñan a resolver problemas, sino también a desarrollar la capacidad de pensar y entender el mundo de una manera diferente',
      photo: josePhoto as string | null,
      photoFull: joseFull as string | null,
    },
    {
      name: 'Camilo Andrés Guzmán Cifuentes',
      bio: 'Estudié Licenciatura en Matemáticas en la Universidad Pedagógica Nacional hasta octavo semestre y luego ejercí la docencia durante tres años. Actualmente retomé mis estudios en la UNAD para obtener mi título.',
      quote: 'La educación es un proceso que no termina nunca',
      photo: null as string | null,
      photoFull: null as string | null,
    },
    {
      name: 'Rosalinda Bermúdez Urbay',
      bio: 'Soy Rosa, técnica en Programación de Software y estudiante de Matemáticas. Decidí estudiar Matemáticas porque quiero demostrar que no son tan difíciles como muchos creen, sino una herramienta para encontrar soluciones, comprender el mundo y superar retos. Me gustaría inspirar a otros a perderles el miedo y descubrir que sí son capaces.',
      quote: 'Las matemáticas no solo nos enseñan a resolver problemas, sino a creer que siempre existe un camino para hacerlo',
      photo: rosaPhoto as string | null,
      photoFull: rosaFull as string | null,
    },
  ],
}
