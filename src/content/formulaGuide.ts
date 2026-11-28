/**
 * Guía de fórmulas: fuente única para la página (KaTeX) y para el PDF descargable.
 * `plain` usa solo caracteres de Latin-1 para que el PDF (fuente estándar) lo muestre sin errores.
 */
export type GuideBlock =
  | { kind: 'formula'; title: string; lines: { tex: string; plain: string }[]; notes: string[] }
  | { kind: 'list'; title: string; items: string[] }
  | { kind: 'table'; title: string; head: string[]; rows: string[][] }

export const guideIntro =
  'Esta guía reúne, en un solo lugar, las relaciones que permiten calcular los lados y los ángulos de cualquier triángulo: la ley del seno y la ley del coseno. Úsala como consulta rápida mientras resuelves los ejercicios.'

export const guideBlocks: GuideBlock[] = [
  {
    kind: 'list',
    title: 'Notación y símbolos',
    items: [
      'A, B y C (mayúsculas) son los vértices y también las medidas de los ángulos interiores.',
      'a, b y c (minúsculas) son las longitudes de los lados. El lado a es el opuesto al ángulo A, el b al ángulo B y el c al ángulo C.',
      'Los ángulos interiores de todo triángulo suman 180°: A + B + C = 180°.',
      'Desigualdad triangular: cada lado es menor que la suma de los otros dos (a < b + c, b < a + c y c < a + b).',
      'R es el radio de la circunferencia que pasa por los tres vértices (circunferencia circunscrita).',
    ],
  },
  {
    kind: 'formula',
    title: 'Ley del seno',
    lines: [
      {
        tex: String.raw`\dfrac{a}{\operatorname{sen}A}=\dfrac{b}{\operatorname{sen}B}=\dfrac{c}{\operatorname{sen}C}=2R`,
        plain: 'a / sen A = b / sen B = c / sen C = 2R',
      },
    ],
    notes: [
      'Relaciona cada lado con el seno de su ángulo opuesto: el cociente es el mismo para los tres pares.',
      'Se usa cuando se conoce un lado y su ángulo opuesto (un «par completo») y un dato más.',
      'Para hallar un ángulo: sen B = (b · sen A) / a. Recuerda que el seno de un ángulo y el de su suplementario coinciden.',
    ],
  },
  {
    kind: 'formula',
    title: 'Ley del coseno',
    lines: [
      { tex: String.raw`a^{2}=b^{2}+c^{2}-2bc\cos A`, plain: 'a² = b² + c² - 2bc cos A' },
      { tex: String.raw`b^{2}=a^{2}+c^{2}-2ac\cos B`, plain: 'b² = a² + c² - 2ac cos B' },
      { tex: String.raw`c^{2}=a^{2}+b^{2}-2ab\cos C`, plain: 'c² = a² + b² - 2ab cos C' },
    ],
    notes: [
      'Cada forma calcula un lado a partir de los otros dos y del ángulo comprendido entre ellos.',
      'Si el ángulo es recto, cos 90° = 0 y la ley se reduce al teorema de Pitágoras.',
      'Para hallar un ángulo: cos A = (b² + c² - a²) / (2bc). Si el resultado es negativo, el ángulo es obtuso.',
    ],
  },
  {
    kind: 'formula',
    title: 'Caso ambiguo SSA',
    lines: [
      { tex: String.raw`h=b\operatorname{sen}A`, plain: 'h = b · sen A' },
      { tex: String.raw`\operatorname{sen}B=\dfrac{b\operatorname{sen}A}{a}`, plain: 'sen B = (b · sen A) / a' },
    ],
    notes: [
      'Se conocen los lados a y b y el ángulo A, opuesto a a. h es la altura desde el vértice C.',
      'Con A agudo: si a < h no hay triángulo; si a = h hay uno (rectángulo en B); si h < a < b hay dos; si a ≥ b hay uno.',
      'Con A obtuso o recto: si a > b hay uno; en otro caso, ninguno.',
      'Cuando hay dos soluciones, los ángulos B son suplementarios (suman 180°). Comprueba cada una con A + B + C = 180°.',
    ],
  },
  {
    kind: 'table',
    title: '¿Qué ley elegir?',
    head: ['Datos conocidos', 'Ley', 'Observación'],
    rows: [
      ['ASA (dos ángulos y el lado entre ellos)', 'Seno', 'El tercer ángulo se obtiene con A + B + C = 180°.'],
      ['AAS (dos ángulos y un lado no comprendido)', 'Seno', 'Igual que el caso anterior.'],
      ['SSA (dos lados y un ángulo opuesto a uno)', 'Seno', 'Puede haber 0, 1 o 2 soluciones.'],
      ['SAS (dos lados y el ángulo comprendido)', 'Coseno', 'Primero se calcula el tercer lado.'],
      ['SSS (tres lados)', 'Coseno', 'Se calculan los ángulos con la forma despejada.'],
    ],
  },
  {
    kind: 'formula',
    title: 'Grados y radianes',
    lines: [
      { tex: String.raw`\text{rad}=\text{grados}\cdot\dfrac{\pi}{180}`, plain: 'radianes = grados · π / 180' },
      { tex: String.raw`\text{grados}=\text{rad}\cdot\dfrac{180}{\pi}`, plain: 'grados = radianes · 180 / π' },
    ],
    notes: [
      'Antes de calcular con una calculadora, verifica que esté en el modo correcto (grados o radianes).',
      'Equivalencias útiles: 180° = π rad, 90° = π/2 rad, 60° = π/3 rad.',
    ],
  },
  {
    kind: 'list',
    title: 'Errores frecuentes',
    items: [
      'Emparejar un lado con un ángulo que no es su opuesto en la ley del seno.',
      'Olvidar el segundo triángulo posible en el caso SSA (el ángulo suplementario).',
      'Usar la ley del seno cuando se conocen dos lados y el ángulo comprendido: ahí corresponde la ley del coseno.',
      'Restar mal en la ley del coseno: el término -2bc cos A cambia de signo si A es obtuso.',
      'Calcular con la calculadora en el modo equivocado (radianes en lugar de grados, o al revés).',
      'Redondear en pasos intermedios: conviene redondear solo la respuesta final.',
      'No verificar el resultado: los ángulos deben sumar 180° y el lado mayor debe oponerse al ángulo mayor.',
    ],
  },
]
