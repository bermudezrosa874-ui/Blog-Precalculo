import { solveAngleAngleSide, solveSAS, solveSSA, solveSSS, toDeg } from '../../math/geometry'
import type { Lesson } from './types'
import { DEG, checkLine, closing, cos, def, error, example, fig, formula, h, list, n, p, sin, t, table } from './helpers'

const COS_A = String.raw`a^{2}=b^{2}+c^{2}-2bc\cos A`
const LAW = String.raw`\dfrac{a}{\operatorname{sen}A}=\dfrac{b}{\operatorname{sen}B}=\dfrac{c}{\operatorname{sen}C}`

export const unit4: Lesson[] = [
  /* 1 ─────────────────────────────────────────────── */
  (() => {
    const T = solveAngleAngleSide(40, 60, { name: 'c', value: 10 })!
    const viaCos = Math.sqrt(T.b * T.b + T.c * T.c - 2 * T.b * T.c * cos(T.A))
    return {
      title: 'Comparación: ley del seno vs. ley del coseno',
      cites: ['openstax'],
      blocks: [
        p('Las dos leyes describen cualquier triángulo y se complementan: cada una cubre casos que la otra no puede iniciar. Compararlas lado a lado ayuda a entender cuál conviene en cada situación.'),
        formula([LAW, COS_A], 'Ley del seno (arriba) y una de las tres formas de la ley del coseno (abajo)'),
        table(['Aspecto', 'Ley del seno', 'Ley del coseno'], [
          ['Qué relaciona', 'Lados con los senos de sus ángulos opuestos', 'Un lado con los otros dos y el ángulo comprendido'],
          ['Datos que necesita', 'Un par lado–ángulo opuesto, más otro dato', 'Dos lados y el ángulo entre ellos, o los tres lados'],
          ['Casos que resuelve', 'ASA, AAS, SSA', 'SAS, SSS'],
          ['Ambigüedad', 'Sí, en SSA (0, 1 o 2 soluciones)', 'No: el coseno distingue agudos de obtusos'],
          ['Operaciones típicas', 'Productos, cocientes y senos', 'Cuadrados, producto, resta y raíz cuadrada'],
          ['Caso particular', 'Con $C=90°$: $\\operatorname{sen}A=a/c$', 'Con $A=90°$: teorema de Pitágoras'],
          ['Demostración basada en', 'La altura y el seno', 'La altura y el teorema de Pitágoras'],
        ]),
        p('Ambas valen en **todos** los triángulos, incluidos los rectángulos. Elegir una u otra no cambia el resultado, solo la facilidad del camino: son dos descripciones del mismo triángulo.'),
        example(
          'Un mismo lado con las dos leyes',
          'En el triángulo con $A=40°$, $B=60°$ y $c=10$, calcula el lado $a$ con la ley del seno y comprueba con la ley del coseno.',
          [
            { title: 'Ley del seno', tex: [String.raw`a=\dfrac{c\operatorname{sen}A}{\operatorname{sen}C}=\dfrac{10\cdot ${t(sin(40), 4)}}{${t(sin(80), 4)}}\approx ${t(T.a)}`] },
            { title: 'Lado b con la misma ley', tex: [String.raw`b=\dfrac{c\operatorname{sen}B}{\operatorname{sen}C}\approx ${t(T.b)}`] },
            { title: 'Ley del coseno como comprobación', tex: [String.raw`a^{2}=b^{2}+c^{2}-2bc\cos A=${t(T.b * T.b, 3)}+100-2\cdot ${t(T.b, 3)}\cdot 10\cdot ${t(cos(40), 4)}\;\Rightarrow\; a\approx ${t(viaCos)}`] },
            { title: 'Conclusión', text: 'Los dos caminos dan el mismo valor. Cuando los datos permiten ambos, la ley del seno suele ser más corta.' },
          ],
          fig(T, 'Triángulo con A = 40°, B = 60° y c = 10'),
        ),
        closing('Seno y coseno no compiten: son dos puertas de entrada al mismo triángulo.'),
      ],
    } satisfies Lesson
  })(),

  /* 2 ─────────────────────────────────────────────── */
  (() => {
    const asa = solveAngleAngleSide(52, 63, { name: 'c', value: 40 })!
    const amb = solveSSA(9, 12, 38)
    if (amb.kind !== 'two') throw new Error('Datos inconsistentes en la lección 2 de la Unidad 4')
    return {
      title: '¿Cuándo usar la ley del seno?',
      cites: ['openstax'],
      blocks: [
        p('En la práctica no se memorizan casos: se buscan *señales* en los datos. Para la ley del seno, la señal es un par que se ve de un vistazo: un lado y el ángulo que tiene enfrente.'),
        h('Señales de que conviene el seno'),
        list([
          'Hay un **lado y su ángulo opuesto**, ambos conocidos.',
          'Se conocen **dos ángulos**: el tercero sale restando de 180° y siempre aparece un par completo en cuanto se conoce un lado.',
          'Se piden **ángulos o lados que se relacionan con un par** ya conocido, sin necesidad de elevar al cuadrado.',
        ]),
        h('Señales de precaución'),
        list([
          'Si los datos son **dos lados y un ángulo opuesto a uno de ellos** (SSA), hay que analizar si existen cero, una o dos soluciones antes de aceptar un resultado.',
          'Si se piden **ángulos obtusos**, recuerda que el arcoseno entrega siempre un ángulo agudo: revisa el suplementario.',
        ]),
        p('La ley del seno es la más económica: para un lado basta un producto y un cociente, sin cuadrados ni raíces.'),
        example(
          'Datos ASA: camino corto',
          'Un triángulo tiene $A=52°$, $B=63°$ y $c=40$ m entre ellos. Calcula $a$.',
          [
            { title: 'Tercer ángulo y par', text: `$C=180°-52°-63°=${n(asa.C, 0)}°$ y el par completo es $(c, C)$.` },
            { title: 'Cálculo', tex: [String.raw`a=\dfrac{c\operatorname{sen}A}{\operatorname{sen}C}=\dfrac{40\cdot ${t(sin(52), 4)}}{${t(sin(65), 4)}}\approx ${t(asa.a)}\ \text{m}`] },
            { title: 'Comprobación', text: checkLine(asa) },
          ],
          fig(asa, 'Triángulo ASA'),
        ),
        example(
          'Datos SSA: cuidado con la ambigüedad',
          'Un triángulo cumple $a=9$, $b=12$ y $A=38°$. ¿Cuántos triángulos hay?',
          [
            { title: 'Altura', text: `$h=b\\operatorname{sen}A=12\\cdot\\operatorname{sen}38°\\approx ${n(amb.h)}$ y $${n(amb.h)}<9<12$: hay dos triángulos.` },
            { title: 'Los dos ángulos B', text: `$B\\approx ${n(amb.solutions[0].B, 1)}°$ y su suplementario $B′\\approx ${n(amb.solutions[1].B, 1)}°$; ambos dejan un tercer ángulo positivo.` },
          ],
          fig(amb.solutions, 'Dos triángulos con a = 9, b = 12 y A = 38°', { layout: 'fromA' }),
        ),
        error(
          'Usar el seno sin tener un par completo',
          'Escribir $\\dfrac{a}{\\operatorname{sen}A}=\\dfrac{b}{\\operatorname{sen}B}$ cuando solo se conocen $a$, $b$ y $C$.',
          'Ni $A$ ni $B$ se conocen: la ecuación tiene dos incógnitas.',
          'Con dos lados y el ángulo comprendido, empezar por la ley del coseno.',
        ),
        closing('Un lado y su ángulo opuesto: si los ves los dos, el seno está a tu alcance.'),
      ],
    } satisfies Lesson
  })(),

  /* 3 ─────────────────────────────────────────────── */
  (() => {
    const sas = solveSAS(20, 30, 48)!
    const sss = solveSSS(9, 11, 18)!
    return {
      title: '¿Cuándo usar la ley del coseno?',
      cites: ['openstax'],
      blocks: [
        p('La señal de la ley del coseno es la opuesta de la del seno: **no hay un par lado–ángulo opuesto completo**. Ocurre en dos situaciones.'),
        list([
          '**SAS:** se conocen dos lados y el ángulo que forman. El ángulo conocido es opuesto al lado que falta, que se calcula directamente.',
          '**SSS:** se conocen los tres lados y no hay ningún ángulo. Cada ángulo se obtiene despejando el coseno.',
        ]),
        h('Ventaja: sin ambigüedad'),
        p('El coseno es distinto para cada ángulo entre 0° y 180°, de modo que $\\cos^{-1}$ entrega siempre el ángulo correcto, sea agudo u obtuso. Por eso, para hallar un ángulo a partir de lados conviene el coseno, sobre todo si se sospecha que es obtuso.'),
        example(
          'SAS: el lado que cierra el triángulo',
          'Un terreno tiene dos lados de 20 m y 30 m que forman un ángulo de $48°$. ¿Cuánto mide el tercer lado?',
          [
            { title: 'Cálculo', tex: [String.raw`a^{2}=20^{2}+30^{2}-2\cdot 20\cdot 30\cos 48^{\circ}=1300-${t(1200 * cos(48), 3)}=${t(sas.a * sas.a, 3)}\;\Rightarrow\; a\approx ${t(sas.a)}\ \text{m}`] },
            { title: 'Comprobación', text: 'El resultado debe estar entre $|30-20|=10$ y $30+20=50$: se cumple.' },
          ],
          fig(sas, 'Terreno con lados de 20 m y 30 m y ángulo de 48°'),
        ),
        example(
          'SSS: un ángulo que podría ser obtuso',
          'Un triángulo tiene lados de 9, 11 y 18 cm. Calcula el ángulo mayor.',
          [
            { title: 'Ángulo opuesto a 18', tex: [String.raw`\cos C=\dfrac{9^{2}+11^{2}-18^{2}}{2\cdot 9\cdot 11}=\dfrac{-122}{198}\approx ${t(-122 / 198, 4)}\;\Rightarrow\; C\approx ${t(sss.C, 1)}${DEG}`] },
            { title: 'Interpretación', text: 'Coseno negativo: ángulo obtuso. Con el arcoseno habría que revisar el suplementario; con el arcocoseno el resultado sale directo.' },
          ],
          fig(sss, 'Triángulo de lados 9, 11 y 18'),
        ),
        error(
          'Aplicar el coseno con un ángulo que no está comprendido',
          'Con dos lados y un ángulo opuesto a uno de ellos (SSA), escribir directamente $a^{2}=b^{2}+c^{2}-2bc\\cos A$ como si $A$ estuviera entre $b$ y $c$.',
          'En la ley del coseno el ángulo debe ser el que forman los dos lados que se combinan.',
          'En SSA conviene la ley del seno, analizando las posibles soluciones.',
        ),
        closing('Sin par completo, la ley del coseno es el camino: dos lados y el ángulo entre ellos, o los tres lados.'),
      ],
    } satisfies Lesson
  })(),

  /* 4 ─────────────────────────────────────────────── */
  {
    title: 'Cómo elegir la ley adecuada (árbol de decisiones)',
    cites: ['openstax'],
    blocks: [
      p('Para no depender de la memoria, se puede seguir un procedimiento fijo. Cada pregunta del árbol lleva a una decisión.'),
      h('Árbol de decisiones'),
      list([
        '**Paso 1.** Dibuja el triángulo, rotula $A$, $B$, $C$ con sus lados opuestos $a$, $b$, $c$ y marca los tres datos conocidos.',
        '**Paso 2.** ¿Se conocen los tres ángulos y ningún lado? → *No se puede resolver*: faltaría la escala.',
        '**Paso 3.** ¿Se conocen dos ángulos? → Calcula el tercero (180° − A − B). Ya hay un par completo → **ley del seno** (ASA o AAS).',
        '**Paso 4.** ¿Se conocen los tres lados? → **ley del coseno** (SSS).',
        '**Paso 5.** ¿Dos lados y el ángulo *comprendido* entre ellos? → **ley del coseno** (SAS).',
        '**Paso 6.** ¿Dos lados y un ángulo *opuesto a uno de ellos*? → **ley del seno** (SSA), analizando si hay 0, 1 o 2 soluciones.',
        '**Paso 7.** Tras el primer cálculo, vuelve a mirar los datos: casi siempre aparece un par completo y la ley del seno termina el trabajo.',
      ]),
      table(['Datos', 'Primer paso', 'Observación'], [
        ['ASA o AAS', 'Tercer ángulo y ley del seno', 'Solución única'],
        ['SSA', 'Ley del seno', 'Revisar 0, 1 o 2 soluciones'],
        ['SAS', 'Ley del coseno', 'Después, seno o coseno para los ángulos'],
        ['SSS', 'Ley del coseno', 'Empezar por el ángulo mayor'],
        ['AAA', 'Ninguno', 'Solo da la forma, no el tamaño'],
      ]),
      example(
        'Aplicar el árbol',
        'Indica el primer paso para cada conjunto de datos.',
        [
          { title: '(a) A = 40°, B = 75°, a = 12', text: 'Dos ángulos y un lado (AAS). Calculo $C=65°$ y uso la ley del seno con el par $(a, A)$.' },
          { title: '(b) a = 5, b = 8, c = 10', text: 'Tres lados (SSS). Ley del coseno, empezando por el ángulo opuesto a 10.' },
          { title: '(c) b = 14, c = 9, A = 62°', text: '$A$ está entre $b$ y $c$ (SAS). Ley del coseno para $a$.' },
          { title: '(d) a = 11, b = 15, A = 40°', text: 'Par $(a, A)$ completo y otro lado (SSA). Ley del seno; la altura $h=15\\operatorname{sen}40°\\approx 9{,}6$ cumple $h<a<b$, así que hay dos soluciones.' },
          { title: '(e) A = 50°, B = 60°, C = 70°', text: 'Tres ángulos sin ningún lado: no se pueden calcular longitudes.' },
        ],
      ),
      closing('El árbol de decisiones cabe en una pregunta: ¿tengo un par lado–ángulo opuesto? Sí, seno; no, coseno.'),
    ],
  },

  /* 5 ─────────────────────────────────────────────── */
  (() => {
    const T = solveSAS(13, 19, 54)! // b = 13, c = 19
    const rounded = Math.round(T.a * 10) / 10
    const Bround = toDeg(Math.asin((13 * sin(54)) / rounded))
    const U = solveSSS(8, 11, 14)!
    return {
      title: 'Aplicación combinada de las dos leyes',
      cites: ['openstax'],
      blocks: [
        p('Muchos problemas no se resuelven con una sola ley. Un caso típico es SAS: el coseno da el lado que falta, y entonces aparece el par lado–ángulo opuesto que permite usar el seno. Combinar leyes solo tiene sentido cuando el segundo paso **depende realmente** del resultado del primero.'),
        h('Cuándo es necesaria la combinación'),
        list([
          '**SAS con ángulos pedidos:** coseno para el lado, seno (o coseno) para los ángulos.',
          '**SSS con ángulos pedidos:** coseno para el ángulo mayor, seno para los otros.',
          '**Problemas en dos triángulos:** el resultado del primero es un dato del segundo.',
        ]),
        example(
          'SAS completo',
          'En un triángulo, $b=13$, $c=19$ y $A=54°$. Calcula $a$, $B$ y $C$.',
          [
            { title: 'Ley del coseno', tex: [String.raw`a^{2}=13^{2}+19^{2}-2\cdot 13\cdot 19\cos 54^{\circ}=530-${t(494 * cos(54), 3)}=${t(T.a * T.a, 3)}\;\Rightarrow\; a\approx ${t(T.a, 4)}`] },
            { title: 'Ley del seno para el ángulo opuesto al lado menor', tex: [String.raw`\operatorname{sen}B=\dfrac{b\operatorname{sen}A}{a}=\dfrac{13\cdot ${t(sin(54), 4)}}{${t(T.a, 4)}}\approx ${t((13 * sin(54)) / T.a, 4)}\;\Rightarrow\; B\approx ${t(T.B, 1)}${DEG}`] },
            { title: 'Ángulo C', text: `$C=180°-54°-${n(T.B, 1)}°=${n(T.C, 1)}°$.` },
            { title: 'Comprobación', text: checkLine(T) },
          ],
          fig(T, 'Triángulo con b = 13, c = 19 y A = 54°'),
        ),
        example(
          'SSS combinado',
          'Un triángulo tiene lados 8, 11 y 14. Calcula sus ángulos usando primero el coseno y después el seno.',
          [
            { title: 'Ángulo mayor C (opuesto a 14)', tex: [String.raw`\cos C=\dfrac{8^{2}+11^{2}-14^{2}}{2\cdot 8\cdot 11}=\dfrac{-11}{176}=${t(-11 / 176, 4)}\;\Rightarrow\; C\approx ${t(U.C, 1)}${DEG}`] },
            { title: 'Ángulo A con el seno', tex: [String.raw`\operatorname{sen}A=\dfrac{8\operatorname{sen}C}{14}\approx ${t((8 * sin(U.C)) / 14, 4)}\;\Rightarrow\; A\approx ${t(U.A, 1)}${DEG}`] },
            { title: 'Ángulo B', text: `$B=180°-${n(U.A, 1)}°-${n(U.C, 1)}°=${n(U.B, 1)}°$.` },
          ],
          fig(U, 'Triángulo de lados 8, 11 y 14'),
        ),
        error(
          'Redondear el resultado intermedio',
          `Tras obtener $a\\approx ${n(T.a, 4)}$, usar $a=${n(rounded, 1)}$ en el segundo paso.`,
          `El ángulo $B$ pasa de ${n(T.B, 3)}° a ${n(Bround, 3)}°: el error del primer paso se arrastra al segundo.`,
          'Conservar el valor sin redondear (o al menos cuatro decimales) hasta la respuesta final.',
        ),
        closing('Una ley abre la puerta y la otra la cruza: el coseno consigue el par que el seno necesita.'),
      ],
    } satisfies Lesson
  })(),

  /* 6 ─────────────────────────────────────────────── */
  (() => {
    const river = solveAngleAngleSide(62, 71, { name: 'c', value: 120 })! // AB = 120 m
    const riverErr = solveAngleAngleSide(63, 71, { name: 'c', value: 120 })!
    const lake = solveSAS(340, 270, 52)!
    return {
      title: 'Topografía y medición de distancias inaccesibles',
      cites: [],
      blocks: [
        p('Una distancia es *inaccesible* cuando no se puede recorrer con una cinta: un río, un lago, un barranco. La solución clásica en topografía es la **triangulación**: se mide una distancia accesible (la *base*) y los ángulos hacia el punto lejano, y el resto se calcula.'),
        example(
          'Ancho de un río',
          'Desde los puntos $A$ y $B$ de una orilla, separados 120 m, se ve un árbol $C$ en la orilla opuesta. Se miden $\\angle A=62°$ y $\\angle B=71°$. ¿A qué distancia está el árbol de $A$?',
          [
            { title: 'Datos', text: 'Base $c=AB=120$ m, ángulos $A=62°$ y $B=71°$ (caso ASA).' },
            { title: 'Tercer ángulo', text: `$C=180°-62°-71°=${n(river.C, 0)}°$.` },
            { title: 'Distancia AC (lado b, opuesto a B)', tex: [String.raw`b=\dfrac{c\operatorname{sen}B}{\operatorname{sen}C}=\dfrac{120\cdot ${t(sin(71), 4)}}{${t(sin(47), 4)}}\approx ${t(river.b)}\ \text{m}`] },
            { title: 'Distancia desde B', tex: [String.raw`a=\dfrac{c\operatorname{sen}A}{\operatorname{sen}C}\approx ${t(river.a)}\ \text{m}`] },
            { title: 'Ancho del río', text: `Si se quiere la distancia mínima a la orilla, se usa la altura del triángulo sobre $AB$: $h=b\\operatorname{sen}A\\approx ${n(river.b * sin(62))}$ m.` },
          ],
          fig(river, 'Triángulo de la triangulación del río', { altitude: true }),
        ),
        h('Cuánto importa un error de medición'),
        p('Los ángulos se miden con instrumentos que tienen error. Con los mismos datos del ejemplo, un error de **1°** en el ángulo $A$ (63° en vez de 62°) cambia la distancia $AC$:'),
        formula([String.raw`b_{62^{\circ}}\approx ${t(river.b)}\ \text{m}\quad\longrightarrow\quad b_{63^{\circ}}\approx ${t(riverErr.b)}\ \text{m}`]),
        p(`La diferencia es de unos ${n(Math.abs(riverErr.b - river.b), 1)} m. Por eso se procura una base larga y ángulos bien medidos.`),
        example(
          'Distancia a través de un lago',
          'Desde un punto $P$ se miden $PA=340$ m y $PB=270$ m hasta dos puntos $A$ y $B$ al otro lado de un lago, y el ángulo $\\angle APB=52°$. ¿Cuánto mide $AB$?',
          [
            { title: 'Caso SAS', text: 'Dos lados y el ángulo comprendido entre ellos: ley del coseno.' },
            { title: 'Cálculo', tex: [String.raw`AB^{2}=340^{2}+270^{2}-2\cdot 340\cdot 270\cos 52^{\circ}=${t(340 * 340 + 270 * 270, 0)}-${t(2 * 340 * 270 * cos(52), 1)}=${t(lake.a * lake.a, 1)}\;\Rightarrow\; AB\approx ${t(lake.a)}\ \text{m}`] },
            { title: 'Comprobación', text: 'El resultado queda entre $|340-270|=70$ m y $340+270=610$ m, como debe ser.' },
          ],
          fig(lake, 'Triángulo P-A-B del lago'),
        ),
        closing('Con una base medida y dos o tres ángulos, la trigonometría cruza el río sin mojarse.'),
      ],
    } satisfies Lesson
  })(),

  /* 7 ─────────────────────────────────────────────── */
  (() => {
    const ships = solveSAS(2 * 32, 2 * 24, 70)! // barcos: 32 y 24 km/h durante 2 h, rumbos 40° y 110°
    const d1 = 45
    const d2 = 15
    const tau = 67
    const B = 180 - tau
    const back = solveSAS(d2, d1, B)!
    const triBack = solveSSS(d2, back.a, d1)!
    return {
      title: 'Navegación',
      cites: ['openstax'],
      blocks: [
        p('En navegación aparecen triángulos cuando se combinan desplazamientos con cambios de rumbo. Dos ideas son esenciales: cómo se mide un rumbo y qué ángulo del triángulo corresponde a un giro. Los problemas de barcos que salen de un puerto son un clásico de la ley del coseno.'),
        def('Rumbo', 'El rumbo de una nave es el ángulo, medido en grados desde el norte y en sentido horario, hacia el que se dirige. El ángulo entre dos rumbos que parten del mismo punto es la diferencia de sus valores.'),
        example(
          'Dos barcos que salen del mismo puerto',
          'Del puerto $A$ salen a la vez un barco a 32 km/h con rumbo 40° y otro a 24 km/h con rumbo 110°. ¿A qué distancia se encuentran después de 2 horas?',
          [
            { title: 'Ángulo entre rumbos', text: '$110°-40°=70°$: es el ángulo en $A$ entre los dos recorridos.' },
            { title: 'Distancias recorridas', text: 'Primer barco: $32\\cdot 2=64$ km. Segundo barco: $24\\cdot 2=48$ km.' },
            { title: 'Ley del coseno (SAS)', tex: [String.raw`d^{2}=64^{2}+48^{2}-2\cdot 64\cdot 48\cos 70^{\circ}=${t(64 * 64 + 48 * 48, 0)}-${t(2 * 64 * 48 * cos(70), 2)}=${t(ships.a * ships.a, 2)}\;\Rightarrow\; d\approx ${t(ships.a)}\ \text{km}`] },
          ],
          fig(ships, 'Triángulo formado por el puerto y los dos barcos'),
        ),
        h('Giros y ángulos interiores'),
        p('Cuando un barco gira $\\tau$ grados en un punto, el ángulo **interior** del triángulo que forman sus tres posiciones en ese punto no es $\\tau$, sino su suplementario: $180°-\\tau$.'),
        example(
          'Ruta con un giro y regreso directo',
          'Un barco sale del puerto $A$, navega 45 km hasta $B$, gira 67° y navega 15 km hasta $C$. Si vuelve a $A$ en línea recta, ¿cuánto navega y qué ángulo forma el regreso con el primer tramo?',
          [
            { title: 'Ángulo interior en B', text: `$B=180°-67°=${n(B, 0)}°$.` },
            { title: 'Distancia de regreso (SAS)', tex: [String.raw`b^{2}=15^{2}+45^{2}-2\cdot 15\cdot 45\cos ${B}^{\circ}=${t(15 * 15 + 45 * 45, 0)}-(${t(2 * 15 * 45 * cos(B), 2)})=${t(back.a * back.a, 2)}\;\Rightarrow\; b\approx ${t(back.a)}\ \text{km}`] },
            { title: 'Ángulo en A con la ley del seno', tex: [String.raw`\operatorname{sen}A=\dfrac{15\cdot\operatorname{sen}${B}^{\circ}}{${t(back.a, 4)}}\approx ${t((15 * sin(B)) / back.a, 4)}\;\Rightarrow\; A\approx ${t(triBack.A, 1)}${DEG}`] },
            { title: 'Interpretación', text: `El regreso directo es de ${n(back.a)} km, menos que los ${d1 + d2} km de ida, como corresponde a un atajo. Como el lado de 15 km es menor que el de regreso, el ángulo $A$ es agudo y el arcoseno es seguro.` },
          ],
          fig(triBack, 'Triángulo de la ruta con giro'),
        ),
        error(
          'Usar el ángulo girado como ángulo interior',
          'Escribir $B=67°$ en la ley del coseno del triángulo de la ruta.',
          'El barco gira 67° respecto de su rumbo, pero el ángulo interior del triángulo es el suplementario: 113°.',
          'Calcular siempre $180°-\\tau$ para el ángulo interior.',
        ),
        closing('En el mar, cada giro cambia el triángulo: conviene distinguir el ángulo que se gira del ángulo que se mide dentro del triángulo.'),
      ],
    } satisfies Lesson
  })(),

  /* 8 ─────────────────────────────────────────────── */
  (() => {
    const roof = solveAngleAngleSide(32, 38, { name: 'c', value: 10 })! // cercha: luz 10 m
    const hRoof = roof.b * sin(roof.A)
    const boom = solveSSS(10, 12, 15)! // a = 10 (cable), b = 12 (brazo), c = 15 (distancia)
    return {
      title: 'Arquitectura e ingeniería',
      cites: [],
      blocks: [
        p('En arquitectura e ingeniería, los triángulos aparecen por su rigidez: una vez fijados sus tres lados, la forma no cambia. Por eso se usan en cubiertas, puentes y estructuras de soporte. Esta lección se limita a la parte geométrica: calcular longitudes y ángulos. El análisis de resistencia y de fuerzas es otro tema que requiere normas y cálculos específicos.'),
        example(
          'Cubierta a dos aguas',
          'Una cubierta tiene una luz (ancho) de 10 m. Los faldones forman con la horizontal ángulos de $32°$ y $38°$. Calcula la longitud de cada faldón y la altura de la cumbrera.',
          [
            { title: 'Triángulo', text: `La base mide 10 m (lado $c$), los ángulos en la base son $A=32°$ y $B=38°$, y el ángulo en la cumbrera es $C=${n(roof.C, 0)}°$ (caso ASA).` },
            { title: 'Faldones', tex: [String.raw`a=\dfrac{10\operatorname{sen}32^{\circ}}{\operatorname{sen}110^{\circ}}\approx ${t(roof.a)}\ \text{m},\qquad b=\dfrac{10\operatorname{sen}38^{\circ}}{\operatorname{sen}110^{\circ}}\approx ${t(roof.b)}\ \text{m}`] },
            { title: 'Altura de la cumbrera', tex: [String.raw`h=b\operatorname{sen}A=${t(roof.b)}\cdot\operatorname{sen}32^{\circ}\approx ${t(hRoof)}\ \text{m}`] },
            { title: 'Comprobación', text: `Por el otro faldón: $h=a\\operatorname{sen}B=${n(roof.a)}\\cdot\\operatorname{sen}38°\\approx ${n(roof.a * sin(38))}$ m, el mismo valor.` },
          ],
          fig(roof, 'Triángulo de la cubierta', { altitude: true }),
        ),
        example(
          'Brazo de una grúa',
          'El brazo de una grúa mide 12 m y el cable tensor mide 10 m. La distancia entre sus puntos de anclaje es de 15 m. ¿Qué ángulo forma el brazo con la línea de anclaje?',
          [
            { title: 'Caso SSS', text: 'Se conocen los tres lados: brazo $b=12$, cable $a=10$ y anclaje $c=15$. Se pide el ángulo $A$ entre el brazo y el anclaje, opuesto al cable.' },
            { title: 'Ley del coseno', tex: [String.raw`\cos A=\dfrac{b^{2}+c^{2}-a^{2}}{2bc}=\dfrac{144+225-100}{2\cdot 12\cdot 15}=\dfrac{269}{360}\approx ${t(269 / 360, 4)}\;\Rightarrow\; A\approx ${t(boom.A, 1)}${DEG}`] },
            { title: 'Comprobación', text: checkLine(boom) },
          ],
          fig(boom, 'Triángulo del brazo, el cable y el anclaje'),
        ),
        example(
          'Inclinación de una escalera de obra',
          'Los escalones de una escalera tienen una contrahuella (altura) de 18 cm y una huella (profundidad) de 28 cm. ¿Qué ángulo forma la escalera con la horizontal y cuánto mide la línea de pendiente de un escalón?',
          [
            { title: 'Triángulo rectángulo del escalón', text: 'Catetos: 18 cm (opuesto al ángulo) y 28 cm (adyacente).' },
            { title: 'Ángulo', tex: [String.raw`\operatorname{tan}\theta=\dfrac{18}{28}\;\Rightarrow\; \theta=\operatorname{tan}^{-1}(0{,}6429)\approx ${t(toDeg(Math.atan(18 / 28)), 1)}${DEG}`] },
            { title: 'Línea de pendiente', tex: [String.raw`\sqrt{18^{2}+28^{2}}=\sqrt{1108}\approx ${t(Math.sqrt(1108))}\ \text{cm}`] },
          ],
        ),
        h('Por qué el triángulo es tan útil'),
        list([
          '**Rigidez:** un triángulo con lados fijos no puede deformarse; un cuadrilátero sí.',
          '**Determinación:** tres datos adecuados fijan por completo el triángulo, y las leyes del seno y del coseno permiten calcular el resto.',
        ]),
        error(
          'Suponer que la geometría basta para garantizar la seguridad de una estructura',
          'Dar por buena una cubierta solo porque sus longitudes y ángulos están bien calculados.',
          'La resistencia depende de los materiales, de las cargas y de normas técnicas, que esta lección no cubre.',
          'Usar la trigonometría para la geometría y dejar el análisis estructural a los cálculos y normas correspondientes.',
        ),
        closing('Un triángulo es la forma más sencilla que no se deforma: de ahí que su geometría esté en el corazón de muchas estructuras.'),
      ],
    } satisfies Lesson
  })(),

  /* 9 ─────────────────────────────────────────────── */
  (() => {
    const pond = solveSAS(38, 45, 65)! // pasos: 38 y 45 m, ángulo 65°
    const goal = solveSSS(12, 15, 7)! // a = 12, b = 15, c = 7 (portería): ángulo opuesto a c
    const lot = solveSAS(26, 40, 75)!
    const K = 0.5 * 26 * 40 * sin(75)
    return {
      title: 'Situaciones cotidianas',
      cites: [],
      blocks: [
        p('Las leyes del seno y del coseno aparecen en actividades de todos los días, siempre que haya un triángulo que no sea rectángulo. Estos tres ejemplos muestran cómo reconocer los datos y elegir la ley.'),
        example(
          'Un estanque entre dos árboles',
          'Dos árboles $A$ y $B$ están a ambos lados de un estanque. Desde un punto $P$ se miden $PA=38$ m, $PB=45$ m y el ángulo $\\angle APB=65°$. ¿Qué distancia hay entre los árboles?',
          [
            { title: 'Elección de la ley', text: 'Dos lados y el ángulo comprendido: ley del coseno.' },
            { title: 'Cálculo', tex: [String.raw`AB^{2}=38^{2}+45^{2}-2\cdot 38\cdot 45\cos 65^{\circ}=${t(38 * 38 + 45 * 45, 0)}-${t(2 * 38 * 45 * cos(65), 2)}=${t(pond.a * pond.a, 2)}\;\Rightarrow\; AB\approx ${t(pond.a)}\ \text{m}`] },
          ],
          fig(pond, 'Triángulo P-A-B del estanque'),
        ),
        example(
          'Ángulo de tiro hacia una portería',
          'Una portería de 7 m de ancho tiene sus postes en $A$ y $B$. Un jugador en $P$ está a 12 m de un poste y a 15 m del otro. ¿Con qué ángulo ve la portería?',
          [
            { title: 'Elección de la ley', text: 'Se conocen los tres lados del triángulo $PAB$ (12, 15 y 7): ley del coseno, buscando el ángulo opuesto al lado de 7 m.' },
            { title: 'Cálculo', tex: [String.raw`\cos\theta=\dfrac{12^{2}+15^{2}-7^{2}}{2\cdot 12\cdot 15}=\dfrac{320}{360}\approx ${t(320 / 360, 4)}\;\Rightarrow\; \theta\approx ${t(goal.C, 1)}${DEG}`] },
            { title: 'Interpretación', text: 'Cuanto más cerca de la portería, mayor es ese ángulo: es el ángulo con que se "ve" el arco.' },
          ],
          fig(goal, 'Triángulo del jugador y los dos postes'),
        ),
        example(
          'Área de un terreno',
          'Un terreno triangular tiene dos lados de 26 m y 40 m que forman un ángulo de $75°$. ¿Cuál es su área y cuánto mide el tercer lado?',
          [
            { title: 'Área', tex: [String.raw`K=\tfrac{1}{2}\cdot 26\cdot 40\cdot\operatorname{sen}75^{\circ}\approx ${t(K, 1)}\ \text{m}^{2}`] },
            { title: 'Tercer lado (ley del coseno)', tex: [String.raw`a^{2}=26^{2}+40^{2}-2\cdot 26\cdot 40\cos 75^{\circ}\;\Rightarrow\; a\approx ${t(lot.a)}\ \text{m}`] },
            { title: 'Perímetro', text: `$26+40+${n(lot.a)}\\approx ${n(26 + 40 + lot.a)}$ m.` },
          ],
          fig(lot, 'Terreno de lados 26 m y 40 m y ángulo de 75°'),
        ),
        error(
          'No identificar qué ángulo está comprendido',
          'En el ejemplo del estanque, usar el ángulo en $A$ en lugar del ángulo en $P$.',
          'El ángulo medido es el que forman las dos visuales desde $P$, que es el comprendido entre los lados conocidos $PA$ y $PB$.',
          'Dibujar el triángulo y marcar qué ángulo está entre los dos lados conocidos.',
        ),
        closing('La próxima vez que veas dos distancias y el ángulo entre ellas, ya sabes qué ley te está esperando.'),
      ],
    } satisfies Lesson
  })(),
]
