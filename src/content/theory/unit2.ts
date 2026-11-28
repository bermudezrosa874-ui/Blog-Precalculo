import { solveAngleAngleSide, solveSSA, solveSSS, circumradius } from '../../math/geometry'
import type { Lesson } from './types'
import { DEG, checkLine, closing, def, diagram, error, example, fig, formula, h, list, n, p, proof, sin, t, table } from './helpers'

const LAW = String.raw`\dfrac{a}{\operatorname{sen}A}=\dfrac{b}{\operatorname{sen}B}=\dfrac{c}{\operatorname{sen}C}`

const T1 = solveAngleAngleSide(40, 60, { name: 'c', value: 10 })! // 40°, 60°, 80°, c = 10
const k1 = T1.a / sin(T1.A)

export const unit2: Lesson[] = [
  /* 1 ─────────────────────────────────────────────── */
  {
    title: 'Definición y fórmula',
    cites: ['openstax'],
    blocks: [
      p('Con las razones $\\operatorname{sen}$, $\\cos$ y $\\tan$ del triángulo rectángulo se resuelven muchos problemas, pero la mayoría de los triángulos que aparecen en la práctica no tienen un ángulo recto: la sombra de un edificio, la distancia a una isla o la parcela de un terreno forman triángulos *oblicuángulos*. La ley del seno es la primera herramienta que permite resolverlos.'),
      p('Su idea central es sencilla: en cualquier triángulo, la longitud de cada lado es proporcional al seno del ángulo que tiene enfrente.'),
      def('Ley del seno', 'En todo triángulo $ABC$, con lados $a$, $b$ y $c$ opuestos a los ángulos $A$, $B$ y $C$, se cumple:', [LAW]),
      h('Significado de cada símbolo'),
      list([
        '$A$, $B$ y $C$ (mayúsculas) son los vértices y también las medidas de los ángulos interiores.',
        '$a$, $b$ y $c$ (minúsculas) son las longitudes de los lados. El lado $a$ es el opuesto al ángulo $A$: el segmento que une los otros dos vértices.',
        '$\\operatorname{sen}$ es la función seno, aplicada a la medida del ángulo (en grados o en radianes, según el modo de la calculadora).',
      ]),
      h('Formas equivalentes'),
      p('La igualdad puede leerse por pares. Al multiplicar en cruz dos de las fracciones se obtiene, por ejemplo, $a\\operatorname{sen}B=b\\operatorname{sen}A$. También se puede escribir con los senos en el numerador, lo que resulta cómodo para despejar ángulos:'),
      formula([String.raw`\dfrac{\operatorname{sen}A}{a}=\dfrac{\operatorname{sen}B}{b}=\dfrac{\operatorname{sen}C}{c}`], 'Forma recíproca de la ley del seno'),
      diagram(fig(T1, 'Triángulo con A = 40°, B = 60°, C = 80° y c = 10'), 'Triángulo con $A=40°$, $B=60°$, $C=80°$ y $c=10$.'),
      example(
        'Comprobar numéricamente la ley',
        'En el triángulo de la figura, $A=40°$, $B=60°$ y $c=10$ cm. Calcula los lados $a$ y $b$ y verifica que los tres cocientes coinciden.',
        [
          { title: 'Tercer ángulo', text: `Los ángulos interiores suman 180°, así que $C=180°-40°-60°=${n(T1.C, 0)}°$.` },
          {
            title: 'Lados desconocidos',
            tex: [
              String.raw`a=\dfrac{c\operatorname{sen}A}{\operatorname{sen}C}=\dfrac{10\cdot ${t(sin(40), 4)}}{${t(sin(80), 4)}}\approx ${t(T1.a)}`,
              String.raw`b=\dfrac{c\operatorname{sen}B}{\operatorname{sen}C}=\dfrac{10\cdot ${t(sin(60), 4)}}{${t(sin(80), 4)}}\approx ${t(T1.b)}`,
            ],
          },
          {
            title: 'Los tres cocientes',
            tex: [String.raw`\dfrac{a}{\operatorname{sen}A}\approx ${t(T1.a / sin(40))},\quad \dfrac{b}{\operatorname{sen}B}\approx ${t(T1.b / sin(60))},\quad \dfrac{c}{\operatorname{sen}C}\approx ${t(T1.c / sin(80))}`],
          },
          { title: 'Interpretación', text: `Los tres cocientes valen ${n(k1)}: es la constante de proporcionalidad del triángulo. Más adelante veremos que equivale al diámetro de la circunferencia que pasa por los tres vértices.` },
        ],
        fig(T1, 'Triángulo del ejemplo'),
      ),
      closing('La ley del seno convierte una pregunta geométrica en una proporción: cada lado es a su ángulo opuesto lo que cualquier otro lado es al suyo.'),
    ],
  },

  /* 2 ─────────────────────────────────────────────── */
  {
    title: 'Identificación de lados y ángulos opuestos',
    cites: ['openstax'],
    blocks: [
      p('La ley del seno funciona solo si cada lado se empareja con *su* ángulo opuesto. Equivocar un emparejamiento es el error más común, por eso conviene dominar esta identificación antes de calcular.'),
      def('Lado opuesto a un ángulo', 'El lado opuesto a un vértice es el que no pasa por él: el segmento que une los otros dos vértices. Si el vértice se llama $A$, su lado opuesto se rotula $a$.'),
      diagram(fig(T1, 'Triángulo ABC con cada lado frente a su vértice'), 'Cada lado se rotula con la minúscula del vértice que tiene enfrente: $a$ frente a $A$, $b$ frente a $B$ y $c$ frente a $C$.'),
      table(['Ángulo', 'Lado opuesto', 'Segmento que lo forma'], [
        ['$A$', '$a$', 'entre los vértices $B$ y $C$'],
        ['$B$', '$b$', 'entre los vértices $A$ y $C$'],
        ['$C$', '$c$', 'entre los vértices $A$ y $B$'],
      ]),
      h('Un truco práctico'),
      p('Tapa un vértice con el dedo y mira el lado que queda justo enfrente: ese es su opuesto. El emparejamiento no depende de la posición del dibujo (arriba, abajo, girado), solo de qué vértice es cuál.'),
      h('Cuando los vértices tienen otros nombres'),
      p('Si el triángulo se llama $MNP$, la convención es la misma: $m$ es opuesto a $M$, $n$ a $N$ y $p$ a $P$. La ley del seno queda entonces $\\dfrac{m}{\\operatorname{sen}M}=\\dfrac{n}{\\operatorname{sen}N}=\\dfrac{p}{\\operatorname{sen}P}$.'),
      example(
        'Plantear el cálculo en un triángulo con otros nombres',
        'En un triángulo $MNP$ se sabe que $M=50°$, $N=65°$ y $m=12$ cm. Escribe la ley del seno adecuada y calcula $n$.',
        [
          { title: 'Pares lado–ángulo', text: 'El lado $m$ es opuesto a $M$ y el lado $n$ es opuesto a $N$. Ya se conoce el par completo $(m, M)$.' },
          { title: 'Planteamiento', tex: [String.raw`\dfrac{m}{\operatorname{sen}M}=\dfrac{n}{\operatorname{sen}N}`] },
          {
            title: 'Despeje y cálculo',
            tex: [String.raw`n=\dfrac{m\operatorname{sen}N}{\operatorname{sen}M}=\dfrac{12\cdot ${t(sin(65), 4)}}{${t(sin(50), 4)}}\approx ${t((12 * sin(65)) / sin(50))}\ \text{cm}`],
          },
        ],
      ),
      error(
        'Cruzar los pares',
        'Escribir $\\dfrac{a}{\\operatorname{sen}B}=\\dfrac{b}{\\operatorname{sen}A}$.',
        'El lado $a$ no está frente al ángulo $B$; la proporción mezcla lados con ángulos que no les corresponden.',
        'Emparejar cada lado con el seno de su ángulo opuesto: $\\dfrac{a}{\\operatorname{sen}A}=\\dfrac{b}{\\operatorname{sen}B}$.',
      ),
      closing('Antes de escribir cualquier proporción, nombra los pares: A con a, B con b, C con c.'),
    ],
  },

  /* 3 ─────────────────────────────────────────────── */
  (() => {
    const small = solveAngleAngleSide(40, 60, { name: 'c', value: 5 })!
    const right = solveAngleAngleSide(30, 60, { name: 'c', value: 2 })!
    return {
      title: 'Interpretación geométrica',
      cites: ['openstax'],
      blocks: [
        p('¿Qué dice realmente la ley del seno sobre la *forma* de un triángulo? Que los lados guardan entre sí las mismas proporciones que los senos de sus ángulos opuestos. Es decir: los ángulos determinan la forma, y un único lado fija el tamaño.'),
        p('Si el cociente común de la ley del seno se llama $k$, entonces cada lado se obtiene multiplicando $k$ por el seno de su ángulo opuesto:'),
        formula([String.raw`a=k\operatorname{sen}A,\qquad b=k\operatorname{sen}B,\qquad c=k\operatorname{sen}C`]),
        h('Triángulos semejantes'),
        p('Dos triángulos con los mismos ángulos tienen los mismos senos; solo cambia el valor de $k$, que actúa como un factor de escala. Las dos figuras siguientes tienen ángulos de 40°, 60° y 80°, pero el segundo triángulo es el doble de grande:'),
        diagram(fig(small, 'Triángulo pequeño con c = 5'), `Triángulo con $c=5$: $k\\approx ${t(small.a / sin(40))}$.`),
        diagram(fig(T1, 'Triángulo grande con c = 10'), `Triángulo con $c=10$: $k\\approx ${t(k1)}$, el doble.`),
        h('Lado mayor, ángulo mayor'),
        p('De $a=k\\operatorname{sen}A$ se deduce que $a>b$ equivale a $\\operatorname{sen}A>\\operatorname{sen}B$. El seno no crece en todo el intervalo de 0° a 180°, pero en un triángulo la conclusión sigue valiendo: si $A$ fuera obtuso, como $A+B<180°$ se tiene $B<180°-A$ y por tanto $\\operatorname{sen}B<\\operatorname{sen}(180°-A)=\\operatorname{sen}A$. Así, el lado mayor siempre se opone al ángulo mayor.'),
        example(
          'Un caso especial: el triángulo 30°–60°–90°',
          'Un triángulo tiene ángulos $A=30°$, $B=60°$ y $C=90°$, con hipotenusa $c=2$. Calcula los otros lados con la ley del seno y compáralos con los senos de los ángulos.',
          [
            { title: 'Constante k', tex: [String.raw`k=\dfrac{c}{\operatorname{sen}C}=\dfrac{2}{\operatorname{sen}90^{\circ}}=2`] },
            { title: 'Lados', tex: [String.raw`a=2\operatorname{sen}30^{\circ}=${t(right.a)},\qquad b=2\operatorname{sen}60^{\circ}\approx ${t(right.b, 3)}`] },
            { title: 'Interpretación', text: `Los lados ${n(right.a)} : ${n(right.b, 3)} : ${n(right.c)} están en la misma proporción que los senos 0,5 : 0,866 : 1. En un triángulo rectángulo la constante $k$ es la hipotenusa, porque $\\operatorname{sen}90°=1$.` },
          ],
          fig(right, 'Triángulo 30°–60°–90°'),
        ),
        closing('Los ángulos dan la forma; un lado da la escala. La ley del seno es la regla que conecta ambas cosas.'),
      ],
    } satisfies Lesson
  })(),

  /* 4 ─────────────────────────────────────────────── */
  (() => {
    const obt = solveAngleAngleSide(110, 30, { name: 'c', value: 8 })!
    const hh = T1.b * sin(T1.A)
    return {
      title: 'Demostración de la ley del seno',
      cites: ['openstax'],
      blocks: [
        p('La demostración usa solo una idea: la altura de un triángulo lo divide en triángulos rectángulos, donde sí podemos usar el seno. Se trata el caso general y después el de un ángulo obtuso.'),
        diagram(fig(T1, 'Triángulo acutángulo con la altura h desde C', { altitude: true }), 'Triángulo acutángulo: la altura $h$ desde $C$ cae dentro del lado $AB$.'),
        proof('La ley del seno: $\\dfrac{a}{\\operatorname{sen}A}=\\dfrac{b}{\\operatorname{sen}B}$', [
          { text: 'Se traza la altura $h$ desde el vértice $C$ perpendicular a la recta $AB$. El pie de la altura divide el triángulo en dos triángulos rectángulos.' },
          { text: 'En el triángulo rectángulo que contiene al ángulo $A$, la hipotenusa es $b$ y $h$ es el cateto opuesto a $A$:', tex: [String.raw`\operatorname{sen}A=\dfrac{h}{b}\;\Rightarrow\; h=b\operatorname{sen}A`] },
          { text: 'En el otro triángulo rectángulo, la hipotenusa es $a$ y $h$ es el cateto opuesto a $B$:', tex: [String.raw`\operatorname{sen}B=\dfrac{h}{a}\;\Rightarrow\; h=a\operatorname{sen}B`] },
          { text: 'Como ambas expresiones valen $h$, son iguales:', tex: [String.raw`b\operatorname{sen}A=a\operatorname{sen}B`] },
          { text: 'Dividiendo ambos lados entre $\\operatorname{sen}A\\cdot\\operatorname{sen}B$ (que no es cero porque los ángulos de un triángulo están entre 0° y 180°):', tex: [String.raw`\dfrac{a}{\operatorname{sen}A}=\dfrac{b}{\operatorname{sen}B}`] },
          { text: 'Repitiendo el argumento con la altura desde $A$ se obtiene $\\dfrac{b}{\\operatorname{sen}B}=\\dfrac{c}{\\operatorname{sen}C}$, y juntas ambas igualdades dan la ley completa.' },
        ]),
        h('Cuando un ángulo es obtuso'),
        p('Si $A$ es obtuso, el pie de la altura cae fuera del lado $AB$, en su prolongación. El triángulo rectángulo que se forma tiene en $A$ el ángulo $180°-A$, no $A$. Pero $\\operatorname{sen}(180°-A)=\\operatorname{sen}A$, de modo que $h=b\\operatorname{sen}A$ sigue siendo cierto y el resto de la demostración no cambia.'),
        diagram(fig(obt, 'Triángulo con A obtuso y altura exterior', { altitude: true }), `Con $A=110°$ el pie de la altura queda fuera del segmento $AB$ (línea punteada).`),
        example(
          'Comprobar la demostración con números',
          'En el triángulo acutángulo de la primera figura ($A=40°$, $B=60°$, $c=10$) calcula la altura $h$ por los dos caminos de la demostración.',
          [
            { title: 'Por el vértice A', tex: [String.raw`h=b\operatorname{sen}A=${t(T1.b)}\cdot ${t(sin(40), 4)}\approx ${t(hh)}`] },
            { title: 'Por el vértice B', tex: [String.raw`h=a\operatorname{sen}B=${t(T1.a)}\cdot ${t(sin(60), 4)}\approx ${t(T1.a * sin(60))}`] },
            { title: 'Conclusión', text: `Ambos caminos dan h ≈ ${n(hh)}: la igualdad $b\\operatorname{sen}A=a\\operatorname{sen}B$ se cumple, como establece la demostración.` },
          ],
        ),
        closing('Una sola altura basta para unir dos lados con sus ángulos opuestos; repetirla en otro vértice completa la ley.'),
      ],
    } satisfies Lesson
  })(),

  /* 5 ─────────────────────────────────────────────── */
  {
    title: '¿Cuándo utilizar la ley del seno?',
    cites: ['openstax'],
    blocks: [
      p('Cada igualdad de la ley del seno relaciona *cuatro* cantidades: dos lados y sus dos ángulos opuestos. Si se conocen tres de ellas, la cuarta se despeja. La condición práctica es clara: hace falta un **par completo** —un lado y su ángulo opuesto— más un dato adicional.'),
      def('Criterio de uso', 'La ley del seno se aplica directamente cuando se conoce un lado y su ángulo opuesto, además de otro lado o de otro ángulo.'),
      table(['Datos conocidos', 'Nombre del caso', 'Ley directa'], [
        ['Dos ángulos y el lado comprendido entre ellos', 'ASA', 'Seno'],
        ['Dos ángulos y un lado no comprendido', 'AAS', 'Seno'],
        ['Dos lados y un ángulo opuesto a uno de ellos', 'SSA', 'Seno (con posible ambigüedad)'],
        ['Dos lados y el ángulo comprendido', 'SAS', 'Coseno'],
        ['Los tres lados', 'SSS', 'Coseno'],
      ]),
      p('En ASA y AAS el tercer ángulo se obtiene restando de 180°, y así aparece el par completo. En SAS y SSS no existe ningún par lado–ángulo opuesto, por eso la ley del seno no puede iniciar el cálculo: ahí se usa la ley del coseno.'),
      example(
        'Decidir la ley según los datos',
        'Indica para cada situación qué ley permite empezar el cálculo.',
        [
          { title: 'a) A = 35°, B = 80°, b = 9 cm', text: 'Hay un par completo $(b, B)$ y otro ángulo: ley del seno (caso AAS).' },
          { title: 'b) b = 7 cm, c = 10 cm y A = 50°', text: 'El ángulo $A$ está entre $b$ y $c$, y es opuesto al lado desconocido $a$: no hay par completo. Ley del coseno (caso SAS).' },
          { title: 'c) a = 8 cm, b = 5 cm y A = 40°', text: 'El par $(a, A)$ está completo y se conoce otro lado: ley del seno (caso SSA), vigilando si hay una o dos soluciones.' },
          { title: 'd) a = 6 cm, b = 7 cm y c = 9 cm', text: 'No se conoce ningún ángulo: ley del coseno (caso SSS).' },
        ],
      ),
      error(
        'Pretender calcular con solo los tres ángulos',
        'Intentar hallar los lados de un triángulo del que solo se conocen $A$, $B$ y $C$.',
        'Los tres ángulos fijan la forma pero no el tamaño: hay infinitos triángulos semejantes con esos ángulos.',
        'Se necesita al menos un lado conocido.',
      ),
      closing('Pregunta clave antes de empezar: ¿tengo un lado y el ángulo que tiene enfrente? Si la respuesta es sí, la ley del seno está disponible.'),
    ],
  },

  /* 6 ─────────────────────────────────────────────── */
  (() => {
    const asa = solveAngleAngleSide(48, 71, { name: 'c', value: 15 })!
    const aas = solveAngleAngleSide(35, 75, { name: 'a', value: 18 })!
    return {
      title: 'Casos ASA y AAS',
      cites: ['openstax'],
      blocks: [
        p('En los casos ASA (ángulo–lado–ángulo) y AAS (ángulo–ángulo–lado) se conocen dos ángulos y un lado. Son los casos más favorables: el triángulo queda determinado de forma única y la ley del seno lo resuelve sin complicaciones.'),
        def('Casos ASA y AAS', 'En ASA el lado conocido está *entre* los dos ángulos; en AAS el lado conocido es opuesto a uno de ellos. En ambos, dos ángulos y un lado determinan un único triángulo.'),
        h('Método'),
        list([
          '**Tercer ángulo:** $C=180°-A-B$.',
          '**Par completo:** identifica el lado conocido y su ángulo opuesto.',
          '**Lados restantes:** aplica la ley del seno con ese par.',
          '**Comprobación:** los ángulos suman 180° y el lado mayor se opone al ángulo mayor.',
        ]),
        example(
          'Caso ASA',
          'En un triángulo, $A=48°$, $B=71°$ y el lado entre ellos mide $c=15$ cm. Resuelve el triángulo.',
          [
            { title: 'Tercer ángulo', text: `$C=180°-48°-71°=${n(asa.C, 0)}°$.` },
            { title: 'Par completo', text: 'El lado $c=15$ es opuesto a $C=61°$: ese es el par conocido.' },
            {
              title: 'Lados desconocidos',
              tex: [
                String.raw`a=\dfrac{c\operatorname{sen}A}{\operatorname{sen}C}=\dfrac{15\cdot ${t(sin(48), 4)}}{${t(sin(61), 4)}}\approx ${t(asa.a)}`,
                String.raw`b=\dfrac{c\operatorname{sen}B}{\operatorname{sen}C}=\dfrac{15\cdot ${t(sin(71), 4)}}{${t(sin(61), 4)}}\approx ${t(asa.b)}`,
              ],
            },
            { title: 'Comprobación', text: checkLine(asa) },
          ],
          fig(asa, 'Triángulo ASA'),
        ),
        example(
          'Caso AAS',
          'En un triángulo, $A=35°$, $B=75°$ y el lado opuesto a $A$ mide $a=18$ cm. Resuelve el triángulo.',
          [
            { title: 'Tercer ángulo', text: `$C=180°-35°-75°=${n(aas.C, 0)}°$.` },
            { title: 'Par completo', text: 'Aquí el par es $(a, A)=(18, 35°)$.' },
            {
              title: 'Lados desconocidos',
              tex: [
                String.raw`b=\dfrac{a\operatorname{sen}B}{\operatorname{sen}A}=\dfrac{18\cdot ${t(sin(75), 4)}}{${t(sin(35), 4)}}\approx ${t(aas.b)}`,
                String.raw`c=\dfrac{a\operatorname{sen}C}{\operatorname{sen}A}=\dfrac{18\cdot ${t(sin(70), 4)}}{${t(sin(35), 4)}}\approx ${t(aas.c)}`,
              ],
            },
            { title: 'Comprobación', text: checkLine(aas) },
          ],
          fig(aas, 'Triángulo AAS'),
        ),
        p('**Interpretación.** Estos casos corresponden a los criterios de congruencia ALA y LAA: dos triángulos con dos ángulos y un lado correspondiente iguales son congruentes. Por eso nunca hay ambigüedad.'),
        error(
          'Olvidar el tercer ángulo',
          'En el caso ASA, intentar usar $\\dfrac{a}{\\operatorname{sen}A}=\\dfrac{c}{\\operatorname{sen}B}$.',
          'El lado $c$ es opuesto a $C$, no a $B$; sin calcular $C$ no se forma un par completo.',
          'Calcular primero $C=180°-A-B$ y usar el par $(c, C)$.',
        ),
        closing('Dos ángulos y un lado: tercer ángulo, par completo y a despejar.'),
      ],
    } satisfies Lesson
  })(),

  /* 7 ─────────────────────────────────────────────── */
  (() => {
    const two = solveSSA(7, 10, 30)
    const none = solveSSA(3, 10, 30)
    const one = solveSSA(12, 10, 30)
    if (two.kind !== 'two' || one.kind !== 'one') throw new Error('Datos de la lección SSA inconsistentes')
    const [s1, s2] = two.solutions
    return {
      title: 'Caso SSA y soluciones ambiguas',
      cites: ['openstax'],
      blocks: [
        p('En el caso SSA se conocen dos lados y un ángulo *opuesto a uno de ellos*. A diferencia de ASA y AAS, aquí los datos pueden no determinar un único triángulo: según los valores puede haber ninguno, uno o dos. Por eso se llama caso ambiguo.'),
        h('Por qué ocurre'),
        p('Fija el ángulo $A$ y el lado $b$, que va de $A$ a $C$. El lado $a$ debe unir $C$ con un punto $B$ sobre el otro rayo del ángulo, y funciona como un compás de apertura $a$ centrado en $C$. Lo que importa es cuánto mide $a$ comparado con la altura desde $C$:'),
        formula([String.raw`h=b\operatorname{sen}A`], 'Altura desde C sobre el rayo de A'),
        table(['Ángulo A', 'Condición', 'Número de triángulos'], [
          ['Agudo', '$a<h$', 'Ninguno: el compás no llega al rayo'],
          ['Agudo', '$a=h$', 'Uno (triángulo rectángulo en $B$)'],
          ['Agudo', '$h<a<b$', 'Dos: el compás corta el rayo en dos puntos'],
          ['Agudo', '$a\\ge b$', 'Uno: el segundo punto queda "detrás" de $A$'],
          ['Obtuso o recto', '$a>b$', 'Uno'],
          ['Obtuso o recto', '$a\\le b$', 'Ninguno'],
        ]),
        diagram(fig([s1, s2], 'Dos triángulos con a = 7, b = 10 y A = 30°', { layout: 'fromA' }), 'Con $a=7$, $b=10$ y $A=30°$ existen dos triángulos: $B$ (continuo) y $B′$ (punteado).'),
        h('Procedimiento'),
        list([
          'Calcula $\\operatorname{sen}B=\\dfrac{b\\operatorname{sen}A}{a}$.',
          'Si el resultado es mayor que 1, no hay triángulo.',
          'Si es menor o igual que 1, obtén $B_1=\\operatorname{sen}^{-1}(\\operatorname{sen}B)$ y el ángulo suplementario $B_2=180°-B_1$.',
          'Acepta cada candidato solo si $A+B<180°$. Luego calcula $C$ y el lado $c$ para cada triángulo válido.',
        ]),
        example(
          'Dos soluciones',
          'Resuelve el triángulo con $a=7$, $b=10$ y $A=30°$.',
          [
            { title: 'Altura', text: `$h=b\\operatorname{sen}A=10\\cdot 0{,}5=${n(two.h)}$. Como $${n(two.h)}<7<10$, hay dos soluciones.` },
            { title: 'Seno de B', tex: [String.raw`\operatorname{sen}B=\dfrac{10\cdot\operatorname{sen}30^{\circ}}{7}\approx ${t((10 * sin(30)) / 7, 4)}`] },
            { title: 'Dos ángulos B', tex: [String.raw`B_1\approx ${t(s1.B, 1)}${DEG},\qquad B_2=180^{\circ}-B_1\approx ${t(s2.B, 1)}${DEG}`] },
            { title: 'Primer triángulo', text: `$C_1=180°-30°-${n(s1.B, 1)}°=${n(s1.C, 1)}°$ y $c_1=\\dfrac{7\\operatorname{sen}C_1}{\\operatorname{sen}30°}\\approx ${n(s1.c)}$.` },
            { title: 'Segundo triángulo', text: `$C_2=180°-30°-${n(s2.B, 1)}°=${n(s2.C, 1)}°$ y $c_2\\approx ${n(s2.c)}$. Ambos son válidos porque $A+B<180°$ en los dos.` },
            { title: 'Comprobación', text: `Triángulo 1: ${checkLine(s1)} Triángulo 2: ${checkLine(s2)}` },
          ],
        ),
        example(
          'Ninguna solución',
          'Intenta resolver el triángulo con $a=3$, $b=10$ y $A=30°$.',
          [
            { title: 'Altura', text: `$h=10\\cdot\\operatorname{sen}30°=${n(none.h)}$ y $a=3<h$.` },
            { title: 'Seno de B', tex: [String.raw`\operatorname{sen}B=\dfrac{10\cdot 0{,}5}{3}\approx ${t(5 / 3, 4)}>1`] },
            { title: 'Conclusión', text: 'El seno de un ángulo nunca supera 1, así que no existe ningún triángulo con esos datos: el lado $a$ es demasiado corto para alcanzar el rayo.' },
          ],
        ),
        example(
          'Una solución',
          'Resuelve el triángulo con $a=12$, $b=10$ y $A=30°$.',
          [
            { title: 'Condición', text: 'Como $a\\ge b$ y $A$ es agudo, hay una sola solución: el ángulo suplementario no cabe.' },
            { title: 'Cálculo', text: `$\\operatorname{sen}B=\\dfrac{10\\cdot 0{,}5}{12}\\approx ${n((10 * 0.5) / 12, 4)}$ y $B\\approx ${n(one.solutions[0].B, 1)}°$. El candidato suplementario $B_2=${n(180 - one.solutions[0].B, 1)}°$ no sirve, porque con $A=30°$ la suma $A+B_2$ ya supera 180°.` },
            { title: 'Resultado', text: `$C\\approx ${n(one.solutions[0].C, 1)}°$ y $c\\approx ${n(one.solutions[0].c)}$.` },
          ],
          fig(one.solutions[0], 'Triángulo con a = 12, b = 10 y A = 30°', { layout: 'fromA' }),
        ),
        error(
          'Quedarse solo con el ángulo que da la calculadora',
          'Aceptar $B\\approx 45{,}6°$ y no considerar $180°-45{,}6°$.',
          'La función inversa del seno devuelve siempre un ángulo agudo, pero el seno de un ángulo y el de su suplementario coinciden.',
          'Añadir siempre el candidato $180°-B_1$ y comprobar si $A+B<180°$.',
        ),
        closing('El caso SSA no es difícil: es un caso que exige revisar. Altura, seno de B, suplementario y comprobación.'),
      ],
    } satisfies Lesson
  })(),

  /* 8 ─────────────────────────────────────────────── */
  (() => {
    const side = solveAngleAngleSide(52, 64, { name: 'a', value: 14 })!
    const ang = solveSSA(15, 11, 62)
    if (ang.kind !== 'one') throw new Error('Datos de ángulo inconsistentes')
    const tri = ang.solutions[0]
    return {
      title: 'Cálculo de lados y ángulos desconocidos',
      cites: ['openstax'],
      blocks: [
        p('Con un par completo conocido, la ley del seno despeja tanto lados como ángulos. Esta lección reúne las dos operaciones y muestra cómo resolver un triángulo completo, es decir, hallar sus seis elementos.'),
        h('Despejar un lado'),
        p('Si se conocen el par $(a, A)$ y el ángulo $B$, el lado $b$ opuesto a $B$ es:'),
        formula([String.raw`b=\dfrac{a\operatorname{sen}B}{\operatorname{sen}A}`]),
        h('Despejar un ángulo'),
        p('Si se conocen el par $(a, A)$ y el lado $b$, el ángulo $B$ cumple:'),
        formula([String.raw`\operatorname{sen}B=\dfrac{b\operatorname{sen}A}{a}\;\Rightarrow\; B=\operatorname{sen}^{-1}\!\left(\dfrac{b\operatorname{sen}A}{a}\right)`]),
        p('Con $\\operatorname{sen}^{-1}$ la calculadora entrega un ángulo entre 0° y 90°. Hay que decidir si ese valor es el correcto o si corresponde su suplementario. Una regla útil: el ángulo opuesto al lado *menor* nunca es obtuso, de modo que el valor de la calculadora es seguro; para el opuesto a un lado mayor conviene analizar el caso SSA.'),
        example(
          'Calcular un lado',
          'En un triángulo, $A=52°$, $B=64°$ y $a=14$ cm. Calcula $b$.',
          [
            { title: 'Planteamiento', tex: [String.raw`b=\dfrac{a\operatorname{sen}B}{\operatorname{sen}A}=\dfrac{14\cdot ${t(sin(64), 4)}}{${t(sin(52), 4)}}\approx ${t(side.b)}\ \text{cm}`] },
            { title: 'Interpretación', text: `Como $B=64°>A=52°$, el lado $b$ debe ser mayor que $a$: ${n(side.b)} > 14, resultado coherente.` },
          ],
          fig(side, 'Triángulo con A = 52°, B = 64° y a = 14'),
        ),
        example(
          'Calcular un ángulo',
          'En un triángulo, $a=15$ cm, $b=11$ cm y $A=62°$. Calcula $B$.',
          [
            { title: 'Seno de B', tex: [String.raw`\operatorname{sen}B=\dfrac{11\cdot\operatorname{sen}62^{\circ}}{15}=\dfrac{11\cdot ${t(sin(62), 4)}}{15}\approx ${t((11 * sin(62)) / 15, 4)}`] },
            { title: 'Ángulo', text: `$B=\\operatorname{sen}^{-1}(${n((11 * sin(62)) / 15, 4)})\\approx ${n(tri.B, 1)}°$. Como $a>b$ y $A$ es agudo, es la única solución.` },
          ],
        ),
        example(
          'Resolver el triángulo completo',
          'Con los datos del ejemplo anterior ($a=15$, $b=11$, $A=62°$), halla $C$ y $c$.',
          [
            { title: 'Tercer ángulo', text: `$C=180°-62°-${n(tri.B, 1)}°=${n(tri.C, 1)}°$.` },
            { title: 'Tercer lado', tex: [String.raw`c=\dfrac{a\operatorname{sen}C}{\operatorname{sen}A}=\dfrac{15\cdot\operatorname{sen}${t(tri.C, 1)}${DEG}}{${t(sin(62), 4)}}\approx ${t(tri.c)}`] },
            { title: 'Comprobación', text: checkLine(tri) },
          ],
          fig(tri, 'Triángulo resuelto', { layout: 'fromA' }),
        ),
        error(
          'Redondear en pasos intermedios',
          'Usar $\\operatorname{sen}62°\\approx 0{,}88$ y seguir con ese valor.',
          'Cada redondeo introduce un pequeño error que se arrastra y se amplifica en los pasos siguientes.',
          'Conservar al menos cuatro decimales (o la memoria de la calculadora) y redondear solo la respuesta final.',
        ),
        closing('Un lado se despeja multiplicando; un ángulo, con la función inversa del seno; y siempre se verifica al final.'),
      ],
    } satisfies Lesson
  })(),

  /* 9 ─────────────────────────────────────────────── */
  {
    title: 'Restricciones y existencia de triángulos',
    cites: ['openstax'],
    blocks: [
      p('No todo conjunto de números puede ser el de un triángulo. Antes de resolver conviene comprobar que los datos son compatibles; muchas "respuestas absurdas" provienen de datos que ya eran imposibles.'),
      def('Condiciones de existencia', 'Un triángulo existe cuando: (1) todos sus lados y ángulos son positivos; (2) sus ángulos suman exactamente 180°; y (3) cada lado es menor que la suma de los otros dos (desigualdad triangular estricta).'),
      h('Con lados'),
      p('Si el lado mayor es igual a la suma de los otros dos, los tres lados quedan alineados: el triángulo está *degenerado* y no existe como figura.'),
      h('Con ángulos'),
      p('Dos ángulos de un triángulo deben sumar menos de 180°, pues el tercero ha de ser positivo.'),
      h('Con la ley del seno'),
      p('En el caso SSA, la restricción aparece como una condición sobre el seno: $\\operatorname{sen}B=\\dfrac{b\\operatorname{sen}A}{a}$ solo tiene solución si $\\dfrac{b\\operatorname{sen}A}{a}\\le 1$, es decir, si $a\\ge b\\operatorname{sen}A=h$. Es la misma condición geométrica de la lección anterior: el lado $a$ debe alcanzar la altura.'),
      example(
        'Probar la existencia',
        'Decide si existe un triángulo en cada caso.',
        [
          { title: 'a) Lados 3, 4 y 8', text: 'Como $3+4=7<8$, el lado mayor supera la suma de los otros dos: no existe.' },
          { title: 'b) Lados 5, 5 y 10', text: 'Como $5+5=10$, hay igualdad: los lados quedan alineados (triángulo degenerado), no existe.' },
          { title: 'c) Lados 6, 7 y 12', text: 'Se cumple $6+7=13>12$, $6+12>7$ y $7+12>6$: existe.' },
          { title: 'd) Ángulos 100° y 85°', text: 'Suman 185°, más de 180°: no existe.' },
          { title: 'e) a = 3, b = 10, A = 30°', text: `Es SSA con $h=10\\cdot\\operatorname{sen}30°=5$ y $a=3<h$; equivale a $\\operatorname{sen}B\\approx ${n(5 / 3, 3)}>1$: no existe.` },
        ],
      ),
      error(
        'Aceptar un seno mayor que 1 como "error de la calculadora"',
        'Obtener $\\operatorname{sen}B=1{,}67$, atribuirlo a un fallo y probar con otro valor.',
        'No es un fallo: es la señal matemática de que el triángulo no existe con esos datos.',
        'Concluir que el problema no tiene solución y explicarlo con la altura $h=b\\operatorname{sen}A$.',
      ),
      closing('Resolver bien incluye saber cuándo no hay nada que resolver.'),
    ],
  },

  /* 10 ────────────────────────────────────────────── */
  (() => {
    const T = solveSSS(13, 14, 15)!
    const R = circumradius(T)
    const right = solveSSS(3, 4, 5)!
    return {
      title: 'Relación con la circunferencia circunscrita',
      cites: ['openstax', 'mathworld'],
      blocks: [
        p('Por los tres vértices de cualquier triángulo pasa exactamente una circunferencia, llamada *circunscrita*. El cociente común de la ley del seno tiene un significado geométrico preciso: es el diámetro de esa circunferencia.'),
        def('Ley del seno extendida', 'Si $R$ es el radio de la circunferencia circunscrita al triángulo $ABC$, entonces:', [String.raw`\dfrac{a}{\operatorname{sen}A}=\dfrac{b}{\operatorname{sen}B}=\dfrac{c}{\operatorname{sen}C}=2R`]),
        diagram(fig(T, 'Triángulo con su circunferencia circunscrita', { circle: true }), 'La circunferencia pasa por $A$, $B$ y $C$; su centro se marca con un punto.'),
        proof('Por qué $\\dfrac{a}{\\operatorname{sen}A}=2R$', [
          { text: 'Se traza el diámetro $BD$ de la circunferencia circunscrita, de longitud $2R$. Por el teorema de Tales, el ángulo $BCD$ es recto.' },
          { text: 'Los ángulos inscritos $A$ y $D$ abarcan el mismo arco $BC$, así que son iguales (si $A$ es agudo y $D$ está del mismo lado que $A$). En el triángulo rectángulo $BCD$:', tex: [String.raw`\operatorname{sen}D=\dfrac{BC}{BD}=\dfrac{a}{2R}`] },
          { text: 'Como $D=A$, queda $\\operatorname{sen}A=\\dfrac{a}{2R}$, es decir, $\\dfrac{a}{\\operatorname{sen}A}=2R$.' },
          { text: 'Si $A$ es obtuso, $D$ queda del otro lado y $D=180°-A$, pero $\\operatorname{sen}D=\\operatorname{sen}A$ y el resultado es el mismo. Si $A=90°$, $BC$ es un diámetro y $a=2R$. Aplicando lo mismo a $b$ y $c$ se completa la igualdad.' },
        ]),
        h('Una consecuencia: el área'),
        p('Como el área es $K=\\tfrac12 bc\\operatorname{sen}A$ y $\\operatorname{sen}A=\\dfrac{a}{2R}$, se obtiene $K=\\dfrac{abc}{4R}$, es decir:'),
        formula([String.raw`R=\dfrac{abc}{4K}`]),
        p('En un triángulo rectángulo, la hipotenusa es un diámetro de la circunferencia circunscrita, de modo que $R=c/2$ (porque $\\operatorname{sen}90°=1$).'),
        example(
          'Radio circunscrito del triángulo 13–14–15',
          'Calcula el radio de la circunferencia circunscrita al triángulo de lados 13, 14 y 15.',
          [
            { title: 'Ángulo A', tex: [String.raw`\cos A=\dfrac{14^{2}+15^{2}-13^{2}}{2\cdot 14\cdot 15}=\dfrac{252}{420}=0{,}6\;\Rightarrow\; A\approx ${t(T.A, 2)}${DEG},\ \operatorname{sen}A=0{,}8`] },
            { title: 'Ley del seno extendida', tex: [String.raw`2R=\dfrac{a}{\operatorname{sen}A}=\dfrac{13}{0{,}8}=16{,}25\;\Rightarrow\; R=${t(R, 3)}`] },
            { title: 'Comprobación con el área', text: 'El área por la fórmula de Herón es $K=\\sqrt{21\\cdot 8\\cdot 7\\cdot 6}=84$, y $\\dfrac{abc}{4K}=\\dfrac{13\\cdot 14\\cdot 15}{4\\cdot 84}=\\dfrac{2730}{336}=8{,}125$: coincide.' },
          ],
          fig(T, 'Triángulo 13-14-15 con su circunferencia', { circle: true }),
        ),
        example(
          'El triángulo rectángulo 3–4–5',
          'Calcula $R$ para el triángulo de lados 3, 4 y 5.',
          [
            { title: 'Ángulo recto', text: `Como $3^2+4^2=5^2$, el ángulo opuesto al lado 5 mide ${n(right.C, 0)}°, y $2R=\\dfrac{5}{\\operatorname{sen}90°}=5$.` },
            { title: 'Resultado', text: '$R=2{,}5$: la mitad de la hipotenusa, como se anticipó.' },
          ],
        ),
        closing('El cociente de la ley del seno no es un número cualquiera: mide la circunferencia que abraza al triángulo.'),
      ],
    } satisfies Lesson
  })(),

  /* 11 ────────────────────────────────────────────── */
  (() => {
    const wrongB = (T1.a * sin(T1.A)) / sin(T1.B)
    const two = solveSSA(7, 10, 30)
    if (two.kind !== 'two') throw new Error('inconsistente')
    const exactB = (10 * sin(60)) / sin(80)
    const roundB = (10 * 0.87) / 0.98
    return {
      title: 'Errores frecuentes',
      cites: ['openstax'],
      blocks: [
        p('Casi todos los errores con la ley del seno vienen de unas pocas confusiones. Reconocerlas de antemano ahorra muchos resultados incorrectos.'),
        error(
          'Cruzar los pares lado–ángulo',
          `En el triángulo con $A=40°$, $B=60°$ y $a=${n(T1.a)}$, calcular $b=\\dfrac{a\\operatorname{sen}A}{\\operatorname{sen}B}\\approx ${n(wrongB)}$.`,
          `Se multiplicó por el seno del ángulo equivocado. El valor correcto es $b=\\dfrac{a\\operatorname{sen}B}{\\operatorname{sen}A}\\approx ${n(T1.b)}$, y además un ángulo mayor ($B>A$) exige un lado mayor, cosa que ${n(wrongB)} < ${n(T1.a)} contradice.`,
          'Cada lado se divide entre el seno de su propio ángulo opuesto.',
        ),
        error(
          'Olvidar el segundo triángulo del caso SSA',
          `Con $a=7$, $b=10$ y $A=30°$, quedarse con $B\\approx ${n(two.solutions[0].B, 1)}°$.`,
          `El ángulo $B′=180°-${n(two.solutions[0].B, 1)}°=${n(two.solutions[1].B, 1)}°$ también cumple la proporción y deja un tercer ángulo positivo ($C′=${n(two.solutions[1].C, 1)}°$).`,
          'Revisar siempre el ángulo suplementario y comprobar $A+B<180°$.',
        ),
        error(
          'Usar la ley del seno cuando no hay par completo',
          'Con $b=8$, $c=12$ y $A=60°$ (caso SAS), escribir $\\dfrac{a}{\\operatorname{sen}60°}=\\dfrac{b}{\\operatorname{sen}B}$.',
          'Esa ecuación tiene dos incógnitas, $a$ y $B$: no hay un par lado–ángulo completo, y el ángulo conocido no es opuesto a $b$ ni a $c$.',
          'Calcular $a$ con la ley del coseno y después seguir con la del seno si hace falta.',
        ),
        error(
          'Calculadora en el modo equivocado',
          `Calcular $\\operatorname{sen}30$ con la calculadora en radianes y obtener $${n(Math.sin(30), 3)}$.`,
          'Con la calculadora en modo radianes, "30" se interpreta como 30 radianes, no como 30 grados.',
          'Verificar el modo antes de empezar: en grados, $\\operatorname{sen}30°=0{,}5$.',
        ),
        error(
          'Redondear demasiado pronto',
          `Para $b=\\dfrac{10\\operatorname{sen}60°}{\\operatorname{sen}80°}$, usar $\\operatorname{sen}60°\\approx 0{,}87$ y $\\operatorname{sen}80°\\approx 0{,}98$, y obtener $${n(roundB)}$.`,
          `El valor exacto es ${n(exactB)}: el redondeo anticipado produjo un error de ${n(Math.abs(roundB - exactB))} en un cálculo de una sola línea; en cadenas largas se acumula.`,
          'Redondear solo la respuesta final.',
        ),
        error(
          'Ignorar que el seno no puede superar 1',
          'Obtener $\\operatorname{sen}B\\approx 1{,}67$ y "corregirlo" a 1.',
          'Un valor mayor que 1 indica que el triángulo no existe; forzarlo a 1 fabrica un triángulo que no cumple los datos.',
          'Concluir que no hay solución.',
        ),
        closing('Lista de revisión: pares correctos, par completo disponible, suplementario revisado, modo de la calculadora y redondeo al final.'),
      ],
    } satisfies Lesson
  })(),
]
