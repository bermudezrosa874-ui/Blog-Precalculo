export type IconName =
  | 'home'
  | 'book'
  | 'sigma'
  | 'layers'
  | 'check'
  | 'users'
  | 'bookmark'

export type NavNode = {
  id: string
  label: string
  /** Solo los nodos finales (vistas reales) tienen ruta. Los encabezados únicamente se expanden. */
  path?: string
  icon?: IconName
  children?: NavNode[]
}

export const slugify = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

type Unit = { slug: string; title: string; lessons: string[] }

/**
 * Árbol de Contenido teórico (33 subtemas). La Unidad 1 se simplificó a cuatro subtemas por decisión
 * de la autora; las unidades 2, 3 y 4 conservan todos sus subtemas.
 */
export const theoryUnits: Unit[] = [
  {
    slug: 'unidad-1',
    title: 'Unidad 1. Fundamentos esenciales de trigonometría',
    lessons: [
      'Introducción a la trigonometría',
      'Los triángulos y sus elementos',
      'Razones trigonométricas básicas',
      'Relación entre lados y ángulos',
    ],
  },
  {
    slug: 'unidad-2',
    title: 'Unidad 2. Ley del Seno',
    lessons: [
      'Definición y fórmula',
      'Identificación de lados y ángulos opuestos',
      'Interpretación geométrica',
      'Demostración de la ley del seno',
      '¿Cuándo utilizar la ley del seno?',
      'Casos ASA y AAS',
      'Caso SSA y soluciones ambiguas',
      'Cálculo de lados y ángulos desconocidos',
      'Restricciones y existencia de triángulos',
      'Relación con la circunferencia circunscrita',
      'Errores frecuentes',
    ],
  },
  {
    slug: 'unidad-3',
    title: 'Unidad 3. Ley del Coseno',
    lessons: [
      'Definición y fórmulas principales',
      'Relación con el teorema de Pitágoras',
      'Interpretación geométrica',
      'Demostración mediante proyecciones',
      'Caso SAS',
      'Caso SSS',
      'Cálculo de lados y ángulos desconocidos',
      'Condiciones de existencia del triángulo',
      'Errores frecuentes',
    ],
  },
  {
    slug: 'unidad-4',
    title: 'Unidad 4. Diferencias y aplicaciones',
    lessons: [
      'Comparación: ley del seno vs. ley del coseno',
      '¿Cuándo usar la ley del seno?',
      '¿Cuándo usar la ley del coseno?',
      'Cómo elegir la ley adecuada (árbol de decisiones)',
      'Aplicación combinada de las dos leyes',
      'Topografía y medición de distancias inaccesibles',
      'Navegación',
      'Arquitectura e ingeniería',
      'Situaciones cotidianas',
    ],
  },
]

export const resources = [
  { slug: 'videoteca-educativa', label: 'Videoteca educativa' },
  { slug: 'infografia-interactiva', label: 'Infografía interactiva' },
  { slug: 'material-complementario', label: 'Material complementario' },
]

export const exerciseCategories = [
  { slug: 'ley-del-seno', label: 'Ley del Seno' },
  { slug: 'ley-del-coseno', label: 'Ley del Coseno' },
  { slug: 'aplicaciones-combinadas', label: 'Aplicaciones combinadas' },
]

export const HOME_PATH = '/inicio'
export const FIRST_LESSON_PATH = `/contenido-teorico/unidad-1/${slugify(theoryUnits[0].lessons[0])}`

/** Las SIETE entradas principales, en el orden aprobado. */
export const navTree: NavNode[] = [
  { id: 'inicio', label: 'Inicio', path: HOME_PATH, icon: 'home' },
  {
    id: 'teoria',
    label: 'Contenido teórico',
    icon: 'book',
    children: theoryUnits.map((u) => ({
      id: `teoria-${u.slug}`,
      label: u.title,
      children: u.lessons.map((l) => ({
        id: `teoria-${u.slug}-${slugify(l)}`,
        label: l,
        path: `/contenido-teorico/${u.slug}/${slugify(l)}`,
      })),
    })),
  },
  {
    id: 'recursos',
    label: 'Recursos educativos',
    icon: 'layers',
    children: resources.map((r) => ({
      id: `recursos-${r.slug}`,
      label: r.label,
      path: `/recursos-educativos/${r.slug}`,
    })),
  },
  {
    id: 'ejercicios',
    label: 'Ejercicios y problemas',
    icon: 'sigma',
    children: exerciseCategories.map((c) => ({
      id: `ejercicios-${c.slug}`,
      label: c.label,
      path: `/ejercicios-y-problemas/${c.slug}`,
    })),
  },
  { id: 'evaluacion', label: 'Evaluación', path: '/evaluacion', icon: 'check' },
  { id: 'autores', label: 'Autores', path: '/autores', icon: 'users' },
  { id: 'referencias', label: 'Referencias bibliográficas', path: '/referencias', icon: 'bookmark' },
]

/** Cadena de ancestros (incluye el nodo) para una ruta, o [] si no existe. */
export function trailForPath(pathname: string, nodes: NavNode[] = navTree): NavNode[] {
  for (const n of nodes) {
    if (n.path === pathname) return [n]
    if (n.children) {
      const sub = trailForPath(pathname, n.children)
      if (sub.length) return [n, ...sub]
    }
  }
  return []
}

export type Leaf = { node: NavNode; trail: NavNode[] }

export function flattenLeaves(nodes: NavNode[] = navTree, trail: NavNode[] = []): Leaf[] {
  return nodes.flatMap((n) =>
    n.children
      ? flattenLeaves(n.children, [...trail, n])
      : n.path
        ? [{ node: n, trail: [...trail, n] }]
        : [],
  )
}
