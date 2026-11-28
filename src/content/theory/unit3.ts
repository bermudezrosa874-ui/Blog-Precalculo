import { solveSAS, solveSSS } from '../../math/geometry'
import type { Lesson } from './types'
import { DEG, checkLine, closing, cos, def, diagram, error, example, fig, formula, h, list, n, p, proof, sin, t, table } from './helpers'

const COS_A = String.raw`a^{2}=b^{2}+c^{2}-2bc\cos A`
const COS_B = String.raw`b^{2}=a^{2}+c^{2}-2ac\cos B`
const COS_C = String.raw`c^{2}=a^{2}+b^{2}-2ab\cos C`

const S1 = solveSAS(8, 12, 60)! // b = 8, c = 12, A = 60°

export const unit3: Lesson[] = [
  /* 1 ─────────────────────────────────────────────── */
  {
    title: 'Definición y fórmulas principales',
    cites: ['openstax'],
    blocks: [
      p('La ley del seno necesita un par lado–ángulo opuesto. Pero hay triángulos de los que se conocen dos lados y el ángulo que forman, o los tres lados, sin ningún par completo. Para ellos existe la ley del coseno, que generaliza el teorema de Pitágoras a cualquier triángulo.'),
      def('Ley del coseno', 'En todo triángulo $ABC$, con lados $a$, $b$, $c$ opuestos a $A$, $B$, $C$, el cuadrado de cada lado es igual a la suma de los cuadrados de los otros dos menos el doble de su producto por el coseno del ángulo comprendido entre ellos:', [COS_A, COS_B, COS_C]),
      h('Cómo leer la fórmula'),
      list([
        'El lado que aparece solo, a la izquierda (por ejemplo $a$), es el **opuesto** al ángulo que aparece en el coseno ($A$).',
        'Los otros dos lados ($b$ y $c$) son los que **forman** ese ángulo: es el ángulo comprendido entre ellos.',
        'Las tres fórmulas son la misma relación escrita desde cada vértice; se usa la que contiene la incógnita.',
      ]),
      h('Forma para calcular ángulos'),
      p('Despejando el coseno se obtiene la versión útil cuando se conocen los tres lados:'),
      formula([String.raw`\cos A=\dfrac{b^{2}+c^{2}-a^{2}}{2bc}`, String.raw`\cos B=\dfrac{a^{2}+c^{2}-b^{2}}{2ac}`, String.raw`\cos C=\dfrac{a^{2}+b^{2}-c^{2}}{2ab}`]),
      diagram(fig(S1, 'Triángulo con b = 8, c = 12 y A = 60°'), 'Triángulo con $b=8$, $c=12$ y el ángulo comprendido $A=60°$.'),
      example(
        'Calcular el tercer lado',
        'En un triángulo $ABC$, $b=8$ cm, $c=12$ cm y $A=60°$. Calcula $a$.',
        [
          { title: 'Fórmula', tex: [COS_A] },
          { title: 'Sustitución', tex: [String.raw`a^{2}=8^{2}+12^{2}-2\cdot 8\cdot 12\cdot\cos 60^{\circ}=64+144-192\cdot 0{,}5=${t(S1.a * S1.a, 0)}`] },
          { title: 'Raíz', tex: [String.raw`a=\sqrt{${t(S1.a * S1.a, 0)}}\approx ${t(S1.a)}\ \text{cm}`] },
          { title: 'Comprobación', text: checkLine(S1) },
        ],
        fig(S1, 'Triángulo del ejemplo'),
      ),
      closing('La ley del coseno responde a una pregunta distinta de la del seno: ¿cuánto vale el lado que cierra el triángulo, dado el ángulo que forman los otros dos?'),
    ],
  },

  /* 2 ─────────────────────────────────────────────── */
  (() => {
    const r = solveSAS(3, 4, 90)!
    const a60 = solveSAS(3, 4, 60)!
    const a120 = solveSAS(3, 4, 120)!
    return {
      title: 'Relación con el teorema de Pitágoras',
      cites: ['openstax'],
      blocks: [
        p('Si el ángulo $A$ es recto, $\\cos 90°=0$ y el último término de la ley del coseno desaparece. Lo que queda es el teorema de Pitágoras:'),
        formula([String.raw`a^{2}=b^{2}+c^{2}-2bc\cdot 0=b^{2}+c^{2}`], 'Caso A = 90°'),
        p('Por eso se dice que la ley del coseno es una **generalización** del teorema de Pitágoras: el término $-2bc\\cos A$ es la *corrección* que hay que aplicar cuando el ángulo no es recto.'),
        table(['Ángulo A', 'Signo de $\\cos A$', 'Efecto sobre $a^{2}$', 'Comparación con Pitágoras'], [
          ['Agudo ($A<90°$)', 'positivo', 'se resta algo', '$a^{2}<b^{2}+c^{2}$'],
          ['Recto ($A=90°$)', 'cero', 'no cambia', '$a^{2}=b^{2}+c^{2}$'],
          ['Obtuso ($A>90°$)', 'negativo', 'se suma algo', '$a^{2}>b^{2}+c^{2}$'],
        ]),
        p('Esta comparación permite *clasificar* un triángulo sin calcular ángulos: basta comparar el cuadrado del lado mayor con la suma de los cuadrados de los otros dos.'),
        example(
          'El mismo par de lados con tres ángulos distintos',
          'Dos lados miden $b=3$ y $c=4$. Calcula $a$ cuando el ángulo entre ellos es $60°$, $90°$ y $120°$.',
          [
            { title: 'A = 90°', tex: [String.raw`a^{2}=9+16-24\cdot 0=25\;\Rightarrow\; a=${t(r.a, 0)}`] },
            { title: 'A = 60°', tex: [String.raw`a^{2}=25-24\cdot 0{,}5=13\;\Rightarrow\; a\approx ${t(a60.a)}`] },
            { title: 'A = 120°', tex: [String.raw`a^{2}=25-24\cdot(-0{,}5)=37\;\Rightarrow\; a\approx ${t(a120.a)}`] },
            { title: 'Interpretación', text: `Al abrir el ángulo, el lado opuesto crece: ${n(a60.a)} < ${n(r.a, 0)} < ${n(a120.a)}. Con 60° queda por debajo del valor de Pitágoras (5) y con 120° por encima.` },
          ],
        ),
        diagram(fig(a120, 'Triángulo con b = 3, c = 4 y A = 120°'), 'Con $A=120°$, el lado opuesto es mayor que la hipotenusa que daría un ángulo recto.'),
        error(
          'Aplicar Pitágoras a un triángulo que no es rectángulo',
          'Calcular $a=\\sqrt{3^{2}+4^{2}}=5$ con $A=120°$.',
          'Pitágoras solo vale con ángulo recto; con $A=120°$ falta el término $-2bc\\cos A$, que aquí suma.',
          `Usar la ley del coseno: $a=\\sqrt{37}\\approx ${n(a120.a)}$.`,
        ),
        closing('Pitágoras es el caso particular de la ley del coseno en el que la corrección vale cero.'),
      ],
    } satisfies Lesson
  })(),

  /* 3 ─────────────────────────────────────────────── */
  (() => {
    const rows = [30, 60, 90, 120].map((A) => {
      const tr = solveSAS(8, 12, A)!
      const term = 192 * cos(A)
      const calc = Math.abs(term) < 1e-9 ? '208' : term > 0 ? `208-${t(term, 2)}` : `208+${t(-term, 2)}`
      return [`${A}°`, `$${calc}=${t(tr.a * tr.a, 2)}$`, `${n(tr.a)}`]
    })
    return {
      title: 'Interpretación geométrica',
      cites: ['openstax'],
      blocks: [
        p('Una forma de entender la ley del coseno es imaginar dos varillas de longitudes $b$ y $c$ unidas en un vértice, como las patas de un compás. El tercer lado es la distancia entre los extremos libres, y depende de cuánto se abra el ángulo.'),
        p('Si $b$ y $c$ se mantienen fijos y solo cambia $A$, el coseno disminuye al aumentar el ángulo (de 0° a 180°), por lo que $a^{2}=b^{2}+c^{2}-2bc\\cos A$ **aumenta** siempre: a mayor ángulo, mayor lado opuesto.'),
        h('Qué significa el término de corrección'),
        p('El término $b\\cos A$ es la **proyección** del lado $b$ sobre el lado $c$ (cuánto "avanza" $b$ en la dirección de $c$). El término $-2bc\\cos A=-2c\\,(b\\cos A)$ mide, por tanto, cuánto se acorta el lado opuesto respecto de Pitágoras cuando los dos lados se inclinan uno hacia el otro; con ángulo obtuso la proyección apunta al otro sentido y el lado se alarga.'),
        table(['Ángulo A (con $b=8$, $c=12$)', 'Cálculo de $a^{2}$', 'Lado $a$'], rows),
        diagram(fig(S1, 'Triángulo con b = 8, c = 12 y A = 60°'), `Con $A=60°$: $a\\approx ${t(S1.a)}$. La tabla muestra cómo crece $a$ al abrir el ángulo.`),
        example(
          'Predecir sin calcular',
          'Con $b=8$ y $c=12$, ¿qué ángulo $A$ da el lado $a$ más corto posible y cuál el más largo?',
          [
            { title: 'Más corto', text: 'Cuando $A$ tiende a 0°, $\\cos A\\to 1$ y $a^{2}\\to (b-c)^{2}=16$: $a\\to 4$ (las varillas casi se superponen).' },
            { title: 'Más largo', text: 'Cuando $A$ tiende a 180°, $\\cos A\\to -1$ y $a^{2}\\to (b+c)^{2}=400$: $a\\to 20$ (las varillas quedan alineadas en sentidos opuestos).' },
            { title: 'Interpretación', text: 'Por eso cualquier triángulo con esos dos lados cumple $4<a<20$: es la desigualdad triangular vista desde la ley del coseno.' },
          ],
        ),
        closing('Abrir un ángulo estira el lado que tiene enfrente; la ley del coseno dice exactamente cuánto.'),
      ],
    } satisfies Lesson
  })(),

  /* 4 ─────────────────────────────────────────────── */
  (() => {
    const obt = solveSAS(8, 12, 120)!
    return {
      title: 'Demostración mediante proyecciones',
      cites: ['openstax'],
      blocks: [
        p('Se demuestra la fórmula $a^{2}=b^{2}+c^{2}-2bc\\cos A$ usando la altura y el teorema de Pitágoras. La idea es descomponer el lado $c$ en dos tramos: la proyección de $b$ y el resto.'),
        diagram(fig(S1, 'Triángulo con la altura h desde C', { altitude: true }), 'La altura $h$ desde $C$ cae sobre la recta $AB$, formando el punto $D$.'),
        proof('Demostración con la altura y Pitágoras', [
          { text: 'Sea $D$ el pie de la altura trazada desde $C$ sobre la recta $AB$ y sea $h=CD$. En el triángulo rectángulo $ADC$ (ángulo $A$ en el vértice $A$):', tex: [String.raw`AD=b\cos A,\qquad h=b\operatorname{sen}A`] },
          { text: 'El tramo $DB$ es lo que falta para completar el lado $c$:', tex: [String.raw`DB=c-AD=c-b\cos A`] },
          { text: 'El triángulo $DBC$ es rectángulo en $D$ y su hipotenusa es $a$. Por Pitágoras:', tex: [String.raw`a^{2}=h^{2}+DB^{2}=b^{2}\operatorname{sen}^{2}A+(c-b\cos A)^{2}`] },
          { text: 'Se desarrolla el cuadrado:', tex: [String.raw`a^{2}=b^{2}\operatorname{sen}^{2}A+c^{2}-2bc\cos A+b^{2}\cos^{2}A`] },
          { text: 'Se agrupan los términos en $b^{2}$ y se usa la identidad $\\operatorname{sen}^{2}A+\\cos^{2}A=1$:', tex: [String.raw`a^{2}=b^{2}(\operatorname{sen}^{2}A+\cos^{2}A)+c^{2}-2bc\cos A=b^{2}+c^{2}-2bc\cos A`] },
        ]),
        h('Cuando A es obtuso'),
        p('Si $A$ es obtuso, el pie $D$ cae fuera de $AB$, del lado opuesto a $B$. Entonces $AD=b\\cos(180°-A)=-b\\cos A$ y $DB=c+AD=c-b\\cos A$, la misma expresión de antes: el resto de la demostración no cambia.'),
        diagram(fig(obt, 'Triángulo con A obtuso y altura exterior', { altitude: true }), 'Con $A=120°$ el pie de la altura queda fuera del lado $AB$.'),
        proof('Demostración alternativa con coordenadas (válida para cualquier ángulo)', [
          { text: 'Se coloca $A$ en el origen y $B$ sobre el eje $x$. Entonces:', tex: [String.raw`A=(0,0),\qquad B=(c,0),\qquad C=(b\cos A,\ b\operatorname{sen}A)`] },
          { text: 'La distancia entre $B$ y $C$ es el lado $a$:', tex: [String.raw`a^{2}=(b\cos A-c)^{2}+(b\operatorname{sen}A-0)^{2}`] },
          { text: 'Al desarrollar y aplicar $\\operatorname{sen}^{2}A+\\cos^{2}A=1$ se llega a la misma igualdad:', tex: [String.raw`a^{2}=b^{2}+c^{2}-2bc\cos A`] },
        ]),
        example(
          'Comprobar con números',
          'Para $b=8$, $c=12$ y $A=60°$, verifica el valor de $a^{2}$ por el camino de la demostración.',
          [
            { title: 'Piezas', tex: [String.raw`AD=8\cos 60^{\circ}=4,\quad h=8\operatorname{sen}60^{\circ}\approx ${t(8 * sin(60), 4)},\quad DB=12-4=8`] },
            { title: 'Pitágoras', tex: [String.raw`a^{2}=h^{2}+DB^{2}=${t(8 * sin(60) * 8 * sin(60), 2)}+64=${t(S1.a * S1.a, 2)}`] },
            { title: 'Conclusión', text: 'Coincide con el valor 112 obtenido directamente con la ley del coseno.' },
          ],
        ),
        closing('La ley del coseno no es una fórmula caída del cielo: es Pitágoras aplicado a un triángulo rectángulo escondido dentro del triángulo.'),
      ],
    } satisfies Lesson
  })(),

  /* 5 ─────────────────────────────────────────────── */
  (() => {
    const T = solveSAS(9, 14, 38)! // b = 9, c = 14, A = 38°
    const cosC = (T.a * T.a + T.b * T.b - T.c * T.c) / (2 * T.a * T.b)
    const obt = solveSAS(10, 7, 115)!
    return {
      title: 'Caso SAS',
      cites: ['openstax'],
      blocks: [
        p('En el caso SAS (lado–ángulo–lado) se conocen dos lados y el ángulo comprendido entre ellos. El triángulo queda determinado de forma única, y la ley del coseno entrega primero el tercer lado.'),
        def('Caso SAS', 'Con dos lados $b$, $c$ y el ángulo $A$ que forman, el tercer lado es $a=\\sqrt{b^{2}+c^{2}-2bc\\cos A}$. Después se calculan los ángulos restantes.'),
        h('Método'),
        list([
          '**Tercer lado** con la ley del coseno.',
          '**Un ángulo** con la ley del seno, eligiendo el opuesto al lado *menor* (que no puede ser obtuso).',
          '**El último ángulo** restando de 180°.',
          '**Comprobación** con otra relación independiente.',
        ]),
        example(
          'Resolver un triángulo SAS',
          'En un triángulo, $b=9$ cm, $c=14$ cm y $A=38°$. Resuelve el triángulo.',
          [
            { title: 'Tercer lado', tex: [String.raw`a^{2}=9^{2}+14^{2}-2\cdot 9\cdot 14\cos 38^{\circ}=${t(81 + 196, 0)}-${t(252 * cos(38), 4)}=${t(T.a * T.a, 4)}`, String.raw`a=\sqrt{${t(T.a * T.a, 4)}}\approx ${t(T.a)}`] },
            { title: 'Ángulo B (opuesto al lado menor)', tex: [String.raw`\operatorname{sen}B=\dfrac{b\operatorname{sen}A}{a}=\dfrac{9\cdot ${t(sin(38), 4)}}{${t(T.a, 4)}}\approx ${t((9 * sin(38)) / T.a, 4)}\;\Rightarrow\; B\approx ${t(T.B, 1)}${DEG}`] },
            { title: 'Ángulo C', text: `$C=180°-38°-${n(T.B, 1)}°=${n(T.C, 1)}°$.` },
            { title: 'Comprobación independiente', text: `Con la ley del coseno: $\\cos C=\\dfrac{a^{2}+b^{2}-c^{2}}{2ab}\\approx ${n(cosC, 4)}$, que da $C\\approx ${n((Math.acos(cosC) * 180) / Math.PI, 1)}°$: coincide.` },
          ],
          fig(T, 'Triángulo SAS'),
        ),
        example(
          'Un caso con ángulo obtuso',
          'En un triángulo, $b=10$ cm, $c=7$ cm y $A=115°$. Calcula el lado $a$.',
          [
            { title: 'Cálculo', tex: [String.raw`a^{2}=100+49-140\cos 115^{\circ}=149+${t(-140 * cos(115), 4)}=${t(obt.a * obt.a, 4)}\;\Rightarrow\; a\approx ${t(obt.a)}`] },
            { title: 'Interpretación', text: 'El coseno de 115° es negativo, así que el término de corrección *suma*. El lado opuesto al ángulo obtuso resulta el mayor de los tres.' },
          ],
          fig(obt, 'Triángulo SAS con ángulo obtuso'),
        ),
        error(
          'Usar un ángulo que no está comprendido entre los dos lados',
          'Con $b$, $c$ y el ángulo $B$ (que no está entre ellos), escribir $a^{2}=b^{2}+c^{2}-2bc\\cos B$.',
          'En la ley del coseno el ángulo debe ser el comprendido entre los dos lados que aparecen al cuadrado y multiplicados.',
          'Elegir la forma de la ley en la que el ángulo conocido es el opuesto al lado incógnita.',
        ),
        closing('SAS: primero el lado que falta con el coseno; luego, con tranquilidad, los ángulos.'),
      ],
    } satisfies Lesson
  })(),

  /* 6 ─────────────────────────────────────────────── */
  (() => {
    const T = solveSSS(7, 9, 12)! // C obtuso
    const U = solveSSS(6, 7, 8)!
    const cosC = (49 + 81 - 144) / (2 * 7 * 9)
    return {
      title: 'Caso SSS',
      cites: ['openstax'],
      blocks: [
        p('En el caso SSS (lado–lado–lado) se conocen los tres lados y se piden los ángulos. No hay ningún ángulo conocido, de modo que la ley del seno no puede empezar: se usa la ley del coseno despejando el ángulo.'),
        def('Caso SSS', 'Con tres lados que cumplen la desigualdad triangular, cada ángulo se obtiene con $\\cos A=\\dfrac{b^{2}+c^{2}-a^{2}}{2bc}$ (y las formas análogas para $B$ y $C$). El triángulo es único.'),
        h('Recomendación práctica'),
        p('Conviene calcular **primero el ángulo mayor**, que es el opuesto al lado mayor. Así el signo del coseno revela de inmediato si el triángulo es obtusángulo; después los otros dos ángulos son seguros con la ley del seno, porque no pueden ser obtusos.'),
        example(
          'Triángulo con un ángulo obtuso',
          'Un triángulo tiene lados $a=7$, $b=9$ y $c=12$. Calcula sus ángulos.',
          [
            { title: 'Ángulo mayor C (opuesto a 12)', tex: [String.raw`\cos C=\dfrac{a^{2}+b^{2}-c^{2}}{2ab}=\dfrac{49+81-144}{2\cdot 7\cdot 9}=\dfrac{-14}{126}\approx ${t(cosC, 4)}\;\Rightarrow\; C\approx ${t(T.C, 1)}${DEG}`] },
            { title: 'Interpretación', text: 'El coseno es negativo, luego $C$ es obtuso, algo que ya se podía prever: $144>49+81=130$.' },
            { title: 'Ángulo A con la ley del seno', tex: [String.raw`\operatorname{sen}A=\dfrac{a\operatorname{sen}C}{c}=\dfrac{7\cdot ${t(sin(T.C), 4)}}{12}\approx ${t((7 * sin(T.C)) / 12, 4)}\;\Rightarrow\; A\approx ${t(T.A, 1)}${DEG}`] },
            { title: 'Ángulo B', text: `$B=180°-${n(T.A, 1)}°-${n(T.C, 1)}°=${n(T.B, 1)}°$.` },
            { title: 'Comprobación', text: checkLine(T) },
          ],
          fig(T, 'Triángulo SSS con ángulo obtuso'),
        ),
        example(
          'Triángulo acutángulo',
          'Un triángulo tiene lados $a=6$, $b=7$ y $c=8$. Calcula el ángulo mayor.',
          [
            { title: 'Ángulo C (opuesto al lado mayor)', tex: [String.raw`\cos C=\dfrac{36+49-64}{2\cdot 6\cdot 7}=\dfrac{21}{84}=0{,}25\;\Rightarrow\; C\approx ${t(U.C, 2)}${DEG}`] },
            { title: 'Interpretación', text: 'Como el coseno del ángulo mayor es positivo, los tres ángulos son agudos.' },
          ],
          fig(U, 'Triángulo SSS acutángulo'),
        ),
        error(
          'Cambiar el orden de la resta',
          'Escribir $\\cos A=\\dfrac{a^{2}-b^{2}-c^{2}}{2bc}$.',
          'El cuadrado del lado opuesto va restando; con el orden cambiado se obtiene $-\\cos A$ y un ángulo suplementario.',
          'Usar siempre $\\cos A=\\dfrac{b^{2}+c^{2}-a^{2}}{2bc}$.',
        ),
        closing('Con tres lados, el coseno no deja dudas: su signo dice si el ángulo es agudo, recto u obtuso.'),
      ],
    } satisfies Lesson
  })(),

  /* 7 ─────────────────────────────────────────────── */
  (() => {
    const T = solveSAS(11, 15, 72)!
    return {
      title: 'Cálculo de lados y ángulos desconocidos',
      cites: ['openstax'],
      blocks: [
        p('La ley del coseno despeja un lado cuando se conocen los otros dos y el ángulo comprendido, y despeja un ángulo cuando se conocen los tres lados. Esta lección reúne ambos cálculos.'),
        table(['Se busca', 'Se conoce', 'Fórmula'], [
          ['Un lado', 'los otros dos lados y el ángulo entre ellos', '$a=\\sqrt{b^{2}+c^{2}-2bc\\cos A}$'],
          ['Un ángulo', 'los tres lados', '$A=\\cos^{-1}\\!\\left(\\dfrac{b^{2}+c^{2}-a^{2}}{2bc}\\right)$'],
        ]),
        p('**Ventaja de $\\cos^{-1}$.** La función inversa del coseno devuelve ángulos entre 0° y 180°, de modo que distingue agudos de obtusos y no produce ambigüedad. Con $\\operatorname{sen}^{-1}$, en cambio, siempre hay que analizar el ángulo suplementario.'),
        example(
          'Resolver un triángulo completo',
          'En un triángulo, $b=11$ cm, $c=15$ cm y $A=72°$. Halla $a$, $B$ y $C$.',
          [
            { title: 'Lado a', tex: [String.raw`a^{2}=121+225-330\cos 72^{\circ}=${t(346, 0)}-${t(330 * cos(72), 4)}=${t(T.a * T.a, 4)}\;\Rightarrow\; a\approx ${t(T.a)}`] },
            { title: 'Ángulo B con el coseno', tex: [String.raw`\cos B=\dfrac{a^{2}+c^{2}-b^{2}}{2ac}=\dfrac{${t(T.a * T.a, 2)}+225-121}{2\cdot ${t(T.a, 4)}\cdot 15}\approx ${t(cos(T.B), 4)}\;\Rightarrow\; B\approx ${t(T.B, 1)}${DEG}`] },
            { title: 'Ángulo C', text: `$C=180°-72°-${n(T.B, 1)}°=${n(T.C, 1)}°$.` },
            { title: 'Comprobación', text: checkLine(T) },
          ],
          fig(T, 'Triángulo resuelto'),
        ),
        h('Combinar las dos leyes'),
        p('Después de obtener un lado con el coseno ya existe un par lado–ángulo opuesto completo, y la ley del seno puede continuar. Elegir una u otra para el segundo paso es cuestión de comodidad; el coseno es más seguro (sin ambigüedad) y el seno suele ser más rápido.'),
        error(
          'Olvidar la raíz cuadrada',
          `Responder $a=${n(T.a * T.a, 1)}$ para el triángulo anterior.`,
          'La ley del coseno entrega $a^{2}$, no $a$.',
          `Extraer la raíz: $a\\approx ${n(T.a, 1)}$.`,
        ),
        closing('Un lado con raíz cuadrada, un ángulo con arcocoseno, y el resto con la ley del seno o con la suma de ángulos.'),
      ],
    } satisfies Lesson
  })(),

  /* 8 ─────────────────────────────────────────────── */
  (() => {
    const A1 = (3 ** 2 + 7 ** 2 - 2 ** 2) / (2 * 3 * 7) // a = 2, b = 3, c = 7: no existe
    const A2 = (5 ** 2 + 9 ** 2 - 4 ** 2) / (2 * 5 * 9) // a = 4, b = 5, c = 9: degenerado
    const V = solveSSS(5, 6, 7)!
    return {
      title: 'Condiciones de existencia del triángulo',
      cites: ['openstax'],
      blocks: [
        p('En el caso SSS, el coseno de un ángulo debe estar entre −1 y 1. Esa simple exigencia equivale exactamente a la desigualdad triangular, y da una prueba de ella a partir de la ley del coseno.'),
        proof('La desigualdad triangular a partir de la ley del coseno', [
          { text: 'Un ángulo interior $A$ cumple $-1<\\cos A<1$, es decir:', tex: [String.raw`-1<\dfrac{b^{2}+c^{2}-a^{2}}{2bc}<1`] },
          { text: 'La parte derecha, $\\cos A<1$, equivale a $b^{2}+c^{2}-a^{2}<2bc$, o sea $(b-c)^{2}<a^{2}$, y como los lados son positivos:', tex: [String.raw`|b-c|<a`] },
          { text: 'La parte izquierda, $\\cos A>-1$, equivale a $b^{2}+c^{2}-a^{2}>-2bc$, o sea $a^{2}<(b+c)^{2}$:', tex: [String.raw`a<b+c`] },
          { text: 'Juntas: $|b-c|<a<b+c$. Cada lado es menor que la suma de los otros dos y mayor que su diferencia.' },
        ]),
        def('Resumen', 'Un triángulo con lados $a$, $b$, $c$ existe si y solo si cada lado es menor que la suma de los otros dos. Si el coseno despejado cae fuera de $(-1, 1)$, los datos son imposibles.'),
        example(
          'Probar con el coseno',
          'Decide si existen triángulos con estos lados.',
          [
            { title: 'a) a = 2, b = 3, c = 7', text: `$\\cos A=\\dfrac{9+49-4}{2\\cdot 3\\cdot 7}=\\dfrac{54}{42}\\approx ${n(A1, 3)}>1$: imposible (también $2+3=5<7$).` },
            { title: 'b) a = 4, b = 5, c = 9', text: `$\\cos A=\\dfrac{25+81-16}{2\\cdot 5\\cdot 9}=\\dfrac{90}{90}=${n(A2, 0)}$, luego $A=0°$: triángulo degenerado, los lados quedan alineados ($4+5=9$).` },
            { title: 'c) a = 5, b = 6, c = 7', text: `Se cumple $5+6>7$, $5+7>6$ y $6+7>5$: existe, con ángulos ${n(V.A, 1)}°, ${n(V.B, 1)}° y ${n(V.C, 1)}°.` },
          ],
          fig(V, 'Triángulo de lados 5, 6 y 7'),
        ),
        h('En el caso SAS'),
        p('Con dos lados y el ángulo comprendido no hay restricción sobre los lados: basta que el ángulo esté entre 0° y 180°. Siempre existe un único triángulo.'),
        error(
          'Aceptar un coseno mayor que 1',
          'Obtener $\\cos A\\approx 1{,}29$ y concluir que "la calculadora falló".',
          'Es la señal de que los lados no cumplen la desigualdad triangular.',
          'Concluir que el triángulo no existe y verificar con $a<b+c$.',
        ),
        closing('La ley del coseno no solo calcula: también avisa, con un coseno imposible, cuando los datos no forman triángulo.'),
      ],
    } satisfies Lesson
  })(),

  /* 9 ─────────────────────────────────────────────── */
  (() => {
    const wrongSign = Math.sqrt(8 * 8 + 12 * 12 + 2 * 8 * 12 * cos(60))
    const wrongPrec = Math.sqrt((8 * 8 + 12 * 12 - 2 * 8 * 12) * cos(60))
    const noRoot = S1.a * S1.a
    return {
      title: 'Errores frecuentes',
      cites: ['openstax'],
      blocks: [
        p('Estos son los tropiezos más comunes con la ley del coseno. Todos se pueden evitar con una revisión rápida del resultado.'),
        error(
          'Cambiar el signo del término del coseno',
          `Con $b=8$, $c=12$ y $A=60°$, calcular $a^{2}=64+144+192\\cdot 0{,}5$ y obtener $a\\approx ${n(wrongSign)}$.`,
          `La fórmula resta $2bc\\cos A$. Con el signo cambiado se obtiene ${n(wrongSign)} en lugar de ${n(S1.a)}; además, con un ángulo agudo el lado debe quedar por debajo de $\\sqrt{b^{2}+c^{2}}\\approx ${n(Math.sqrt(208))}$.`,
          'Mantener $a^{2}=b^{2}+c^{2}-2bc\\cos A$.',
        ),
        error(
          'Olvidar la raíz cuadrada',
          `Responder $a=${n(noRoot, 0)}$ para el mismo triángulo.`,
          'La fórmula entrega el cuadrado del lado.',
          `Responder $a=\\sqrt{${n(noRoot, 0)}}\\approx ${n(S1.a)}$.`,
        ),
        error(
          'Alterar el orden de las operaciones',
          `Calcular $a=\\sqrt{(64+144-192)\\cdot\\cos 60°}\\approx ${n(wrongPrec)}$.`,
          'El producto $2bc\\cos A$ se calcula completo antes de restarlo de $b^{2}+c^{2}$; no se multiplica el coseno por toda la expresión.',
          `Calcular $64+144-192\\cdot 0{,}5=112$ y luego la raíz: ${n(S1.a)}.`,
        ),
        error(
          'Usar un ángulo que no es el comprendido',
          'Con $b=8$, $c=12$ y el ángulo $B$ dado, escribir $a^{2}=b^{2}+c^{2}-2bc\\cos B$.',
          'La fórmula exige el ángulo entre los dos lados que aparecen multiplicados; con $B$ no hay relación.',
          'Escribir la ley en la forma cuyo ángulo es el conocido, $b^{2}=a^{2}+c^{2}-2ac\\cos B$, o buscar otro camino (por ejemplo, la ley del seno si hay un par completo).',
        ),
        error(
          'Ignorar el signo negativo del coseno de un ángulo obtuso',
          'Calcular $\\cos 120°$ y escribir $0{,}5$.',
          'En ángulos obtusos el coseno es negativo ($\\cos 120°=-0{,}5$); omitir el signo cambia el efecto del término de corrección.',
          'Revisar el signo del coseno: un ángulo mayor que 90° tiene coseno negativo.',
        ),
        error(
          'Calculadora en modo radianes',
          `Calcular $\\cos 60$ y obtener $${n(Math.cos(60), 3)}$.`,
          'Con la calculadora en radianes, "60" significa 60 radianes.',
          'Usar el modo grados: $\\cos 60°=0{,}5$.',
        ),
        closing('Lista de revisión: signo menos, ángulo comprendido, raíz al final, coseno negativo en obtusos y modo de la calculadora.'),
      ],
    } satisfies Lesson
  })(),
]
