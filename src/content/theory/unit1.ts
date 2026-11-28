import { solveAngleAngleSide, solveSAS, solveSSS } from '../../math/geometry'
import type { Lesson } from './types'
import { DEG, closing, cos, def, diagram, error, example, fig, formula, h, list, n, p, proof, sin, t, table } from './helpers'

const deg = (r: number) => (r * 180) / Math.PI

/**
 * Unidad 1. Fundamentos esenciales de trigonometría (cuatro subtemas).
 * Reúne y reorganiza el contenido de los doce subtemas anteriores sin perder conceptos.
 */
export const unit1: Lesson[] = [
  /* 1 ───────────── Introducción a la trigonometría ───────────── */
  (() => {
    const small = solveAngleAngleSide(30, 60, { name: 'c', value: 4 })!
    const big = solveAngleAngleSide(30, 60, { name: 'c', value: 10 })!
    const tree = solveAngleAngleSide(40, 50, { name: 'b', value: 20 })! // a = altura, b = 20 m, c = visual
    const island = solveAngleAngleSide(50, 70, { name: 'c', value: 200 })! // costa AB = 200 m, isla C
    const ramp = deg(Math.asin(1.2 / 10))
    return {
      title: 'Introducción a la trigonometría',
      cites: ['mactutor'],
      blocks: [
        p('La palabra *trigonometría* viene del griego: *trígonon* (triángulo) y *métron* (medida). Literalmente, es la "medida de los triángulos".'),
        def('Trigonometría', 'Rama de las matemáticas que estudia las relaciones entre los lados y los ángulos de los triángulos, y las funciones (seno, coseno, tangente) que expresan esas relaciones.'),
        h('La idea fundamental: el ángulo determina una razón'),
        p('Si dos triángulos rectángulos tienen el mismo ángulo agudo, son semejantes, y por tanto el cociente entre dos de sus lados es el mismo, sin importar el tamaño de los triángulos. Dar nombre a esas razones y usarlas para calcular lados o ángulos desconocidos es el punto de partida de la trigonometría.'),
        diagram(fig(small, 'Triángulo rectángulo pequeño con ángulo de 30°'), 'Triángulo rectángulo con ángulo de 30° e hipotenusa 4: el cateto opuesto mide 2.'),
        diagram(fig(big, 'Triángulo rectángulo grande con ángulo de 30°'), 'Triángulo rectángulo con ángulo de 30° e hipotenusa 10: el cateto opuesto mide 5.'),
        example(
          'El ángulo fija la razón',
          'Compara, en los dos triángulos de las figuras, el cociente entre el cateto opuesto al ángulo de 30° y la hipotenusa.',
          [
            { title: 'Triángulo pequeño', tex: [String.raw`\dfrac{\text{cateto opuesto}}{\text{hipotenusa}}=\dfrac{${t(small.a, 0)}}{4}=${t(small.a / small.c)}`] },
            { title: 'Triángulo grande', tex: [String.raw`\dfrac{\text{cateto opuesto}}{\text{hipotenusa}}=\dfrac{${t(big.a, 0)}}{10}=${t(big.a / big.c)}`] },
            { title: 'Interpretación', text: 'Ambos cocientes valen 0,5. Ese número depende solo del ángulo de 30°; es lo que llamamos el *seno* de 30°.' },
          ],
        ),
        h('Qué tipo de problemas permite resolver'),
        list([
          '**Calcular lados** de un triángulo cuando se conocen algunos ángulos y alguna longitud.',
          '**Calcular ángulos** cuando se conocen longitudes, sin necesidad de transportador.',
          '**Resolver un triángulo**, es decir, hallar sus tres lados y sus tres ángulos a partir de tres datos adecuados.',
          '**Medir indirectamente**: obtener alturas o distancias que no se pueden medir directamente.',
        ]),
        h('Su importancia en las matemáticas'),
        p('La trigonometría permite **medir lo que no se puede medir directamente**: la altura de un edificio, el ancho de un río o la distancia a una montaña se obtienen con unas pocas mediciones fáciles —ángulos y alguna distancia accesible— y un cálculo. Además:'),
        list([
          '**Conecta la geometría con el álgebra**: convierte relaciones entre ángulos y lados en ecuaciones que se pueden resolver.',
          '**Describe fenómenos que se repiten**: las funciones seno y coseno son la base para modelar movimientos periódicos, como las ondas, y se usarán en cursos posteriores de matemáticas y ciencias.',
          '**Es la base de las leyes del seno y del coseno**, que extienden la trigonometría a triángulos de cualquier tipo y son el tema central de este blog.',
        ]),
        h('Una breve referencia histórica'),
        p('La trigonometría se fue construyendo a lo largo de siglos, en estrecha relación con la astronomía. Hiparco de Nicea produjo, alrededor del año 140 a. C., la primera tabla de cuerdas que se conoce; esa tabla se ha perdido, pero Ptolomeo y Teón de Alejandría afirman que escribió una obra sobre las cuerdas en doce libros. Los métodos de Ptolomeo (siglo II) se basan en la función cuerda, $\\operatorname{Crd}$, y su tabla dominó el cálculo trigonométrico y la astronomía teórica hasta el siglo XVI.'),
        p('Una *cuerda* es el segmento que une dos puntos de una circunferencia. En una circunferencia de radio $R$, la cuerda de un ángulo central $2\\alpha$ mide $2R\\operatorname{sen}\\alpha$; con el radio 60 de Ptolomeo resulta $\\operatorname{Crd}(2\\alpha)=120\\operatorname{sen}\\alpha$, es decir:'),
        formula([String.raw`\operatorname{sen}\alpha=\dfrac{\operatorname{Crd}(2\alpha)}{120}`], 'Relación entre la cuerda y el seno (circunferencia de radio 60)'),
        p('Hacia el año 500, Aryabhata presentó una tabla de senos con intervalos de 3° 45′ y usó la palabra *jya* para el seno, que los árabes adoptaron como *jiba*. Los historiadores siguen estudiando cómo se influyeron las tradiciones griega, india y árabe; el origen exacto de cada idea es todavía tema de investigación.'),
        h('Aplicaciones generales en la vida cotidiana'),
        p('No hace falta ser ingeniero para encontrarse con triángulos: aparecen en una rampa, en una escalera apoyada en la pared o en la sombra de un poste.'),
        table(['Situación', 'Triángulo', 'Razón útil'], [
          ['Rampa de acceso', 'Rectángulo: rampa (hipotenusa) y desnivel (cateto)', 'seno'],
          ['Escalera apoyada en una pared', 'Rectángulo: escalera, pared y suelo', 'seno y coseno'],
          ['Altura de un árbol por su sombra o su ángulo de elevación', 'Rectángulo: altura y distancia (catetos)', 'tangente'],
          ['Distancia a un punto al otro lado de un río', 'Oblicuángulo: dos puntos de la orilla y el punto lejano', 'ley del seno'],
        ]),
        example(
          'La altura de un árbol',
          'Un observador está a 20 m de la base de un árbol y mide un ángulo de elevación de $40°$ hacia la copa. ¿Qué altura tiene el árbol?',
          [
            { title: 'Planteamiento', text: 'El triángulo es rectángulo en el pie del árbol. Respecto del ángulo de 40°, la altura es el cateto opuesto y los 20 m son el cateto adyacente: la razón que los relaciona es la tangente.' },
            { title: 'Cálculo', tex: [String.raw`\operatorname{tan}40^{\circ}=\dfrac{h}{20}\;\Rightarrow\; h=20\operatorname{tan}40^{\circ}\approx ${t(20 * Math.tan((40 * Math.PI) / 180))}\ \text{m}`] },
            { title: 'Comprobación', text: `La distancia visual a la copa sería $\\dfrac{20}{\\cos 40°}\\approx ${n(20 / cos(40))}$ m, mayor que la altura, como corresponde a una hipotenusa.` },
          ],
          fig(tree, 'Triángulo rectángulo de la altura del árbol'),
        ),
        example(
          'Inclinación de una rampa',
          'Una rampa de 10 m de longitud sube 1,2 m. ¿Qué ángulo forma con el suelo?',
          [
            { title: 'Planteamiento', text: 'El desnivel es el cateto opuesto al ángulo y la rampa es la hipotenusa: se usa el seno.' },
            { title: 'Cálculo', tex: [String.raw`\operatorname{sen}\theta=\dfrac{1{,}2}{10}=0{,}12\;\Rightarrow\; \theta=\operatorname{sen}^{-1}(0{,}12)\approx ${t(ramp, 1)}${DEG}`] },
          ],
        ),
        example(
          'Un adelanto: la distancia a una isla',
          'Desde dos puntos $A$ y $B$ de una costa, separados 200 m, se ve una isla $C$. Los ángulos con la costa son $A=50°$ y $B=70°$. ¿A qué distancia de $A$ está la isla?',
          [
            { title: 'Por qué no basta el triángulo rectángulo', text: 'Este triángulo no tiene ángulo recto, así que SOH-CAH-TOA no se aplica directamente. Hace falta la ley del seno (Unidad 2).' },
            { title: 'Resultado', text: `Con $C=${n(island.C, 0)}°$, la distancia $AC=b$ es $\\dfrac{200\\operatorname{sen}70°}{\\operatorname{sen}60°}\\approx ${n(island.b)}$ m.` },
          ],
          fig(island, 'Triángulo de la costa y la isla'),
        ),
        error(
          'Creer que la trigonometría es memorizar fórmulas',
          'Aprender "sen = opuesto / hipotenusa" como una frase suelta, sin relacionarla con ningún triángulo.',
          'Sin la idea de que el ángulo fija una razón, las fórmulas parecen arbitrarias y se aplican mal cuando cambia la figura.',
          'Dibujar el triángulo, nombrar sus lados respecto del ángulo y recordar que la razón depende solo del ángulo.',
        ),
        error(
          'Creer que solo sirve para triángulos rectángulos',
          'Concluir que, como el triángulo de la isla no tiene ángulo recto, no se puede resolver.',
          'SOH-CAH-TOA es solo el primer paso: las leyes del seno y del coseno extienden la trigonometría a cualquier triángulo.',
          'Reconocer el tipo de triángulo y elegir la herramienta adecuada.',
        ),
        closing('Un ángulo, una razón: esa es la semilla de toda la trigonometría, y de ella parten las leyes del seno y del coseno.'),
      ],
    } satisfies Lesson
  })(),

  /* 2 ───────────── Los triángulos y sus elementos ───────────── */
  (() => {
    const T1 = solveAngleAngleSide(40, 60, { name: 'c', value: 10 })!
    const S = solveSAS(8, 12, 60)!
    const K = 0.5 * 8 * 12 * sin(60)
    const iso = solveSSS(5, 5, 8)!
    const rect = solveSSS(6, 8, 10)!
    const equi = solveSSS(7, 7, 7)!
    const obt = solveSSS(7, 9, 12)!
    return {
      title: 'Los triángulos y sus elementos',
      cites: [],
      blocks: [
        p('El triángulo es la figura sobre la que se construye toda la trigonometría. Conocer sus elementos, saber clasificarlo y recordar la propiedad de sus ángulos es la base para entender las leyes del seno y del coseno.'),
        def('Triángulo', 'Figura plana formada por tres segmentos que unen tres puntos no alineados. Los puntos se llaman vértices y los segmentos, lados.'),
        h('Lados, vértices y ángulos'),
        list([
          '**Vértices:** los tres puntos $A$, $B$ y $C$ donde se unen los lados.',
          '**Lados:** los tres segmentos que unen los vértices, de longitudes $a$, $b$ y $c$ (cada uno opuesto al vértice de su misma letra).',
          '**Ángulos interiores:** los que forman los lados en cada vértice, por dentro del triángulo.',
          '**Perímetro:** la suma de los tres lados, $P=a+b+c$.',
        ]),
        diagram(fig(T1, 'Triángulo ABC con sus vértices, lados y ángulos'), 'Triángulo $ABC$: el lado $a$ está frente al vértice $A$, el $b$ frente a $B$ y el $c$ frente a $C$.'),
        h('Elementos notables'),
        list([
          '**Altura:** segmento desde un vértice, perpendicular al lado opuesto (o a su prolongación).',
          '**Mediana:** segmento desde un vértice hasta el punto medio del lado opuesto.',
          '**Bisectriz:** semirrecta desde un vértice que divide el ángulo en dos partes iguales.',
          '**Mediatriz:** recta perpendicular a un lado en su punto medio.',
        ]),
        diagram(fig(S, 'Triángulo con la altura trazada desde C', { altitude: true }), 'La altura $h$ desde $C$ es perpendicular a la recta $AB$.'),
        p('La altura sobre el lado $c$ vale $h=b\\operatorname{sen}A$. Como el área es base por altura entre dos, $K=\\tfrac12 c\\,h$, y queda:'),
        formula([String.raw`K=\dfrac{1}{2}\,bc\operatorname{sen}A`], 'Área a partir de dos lados y el ángulo comprendido'),
        example(
          'Perímetro y área',
          'Un triángulo tiene $b=8$, $c=12$ y $A=60°$. Calcula su perímetro y su área.',
          [
            { title: 'Tercer lado', text: `Con la ley del coseno (Unidad 3): $a^{2}=64+144-2\\cdot 8\\cdot 12\\cdot 0{,}5=112$, luego $a\\approx ${n(S.a)}$.` },
            { title: 'Perímetro', text: `$P=${n(S.a)}+8+12\\approx ${n(S.a + 20)}$.` },
            { title: 'Área', tex: [String.raw`K=\tfrac{1}{2}\cdot 8\cdot 12\cdot\operatorname{sen}60^{\circ}\approx ${t(K)}`] },
          ],
          fig(S, 'Triángulo con b = 8, c = 12 y A = 60°'),
        ),
        h('Clasificación según sus lados'),
        table(['Nombre', 'Lados', 'Consecuencia'], [
          ['Equilátero', 'Los tres iguales', 'Los tres ángulos miden 60°'],
          ['Isósceles', 'Dos iguales', 'Los ángulos opuestos a los lados iguales son iguales'],
          ['Escaleno', 'Los tres distintos', 'Los tres ángulos son distintos'],
        ]),
        h('Clasificación según sus ángulos'),
        table(['Nombre', 'Ángulos', 'Criterio con lados (lado mayor $c$)'], [
          ['Acutángulo', 'Los tres menores que 90°', '$c^{2}<a^{2}+b^{2}$'],
          ['Rectángulo', 'Uno de 90°', '$c^{2}=a^{2}+b^{2}$'],
          ['Obtusángulo', 'Uno mayor que 90°', '$c^{2}>a^{2}+b^{2}$'],
        ]),
        p('El criterio de la última columna se justifica con la ley del coseno (Unidad 3): el signo de $\\cos C$ coincide con el de $a^{2}+b^{2}-c^{2}$. Un triángulo recibe un nombre de cada clasificación —por ejemplo, puede ser isósceles y obtusángulo a la vez— y tiene como máximo un ángulo recto u obtuso.'),
        example(
          'Clasificar triángulos',
          'Clasifica los triángulos de lados (a) 5, 5 y 8; (b) 6, 8 y 10; (c) 7, 7 y 7.',
          [
            { title: '(a) 5, 5, 8', text: `Dos lados iguales: isósceles. Como $8^{2}=64>5^{2}+5^{2}=50$, es obtusángulo (el ángulo mayor mide ${n(iso.C, 1)}°).` },
            { title: '(b) 6, 8, 10', text: `Los tres distintos: escaleno. Como $10^{2}=100=6^{2}+8^{2}$, es rectángulo (el ángulo mayor mide ${n(rect.C, 0)}°).` },
            { title: '(c) 7, 7, 7', text: `Los tres iguales: equilátero y, por tanto, acutángulo con tres ángulos de ${n(equi.A, 0)}°.` },
          ],
          fig(iso, 'Triángulo isósceles de lados 5, 5 y 8'),
        ),
        h('Triángulos rectángulos y oblicuángulos'),
        def('Rectángulo y oblicuángulo', 'Un triángulo es **rectángulo** si tiene un ángulo de 90° (sus lados se llaman entonces catetos e hipotenusa). Es **oblicuángulo** si no tiene ángulo recto: puede ser acutángulo (tres ángulos agudos) u obtusángulo (uno obtuso).'),
        table(['Tipo', 'Herramientas principales'], [
          ['Rectángulo', 'Teorema de Pitágoras y razones $\\operatorname{sen}$, $\\cos$, $\\operatorname{tan}$ (siguiente subtema)'],
          ['Oblicuángulo (acutángulo u obtusángulo)', 'Ley del seno y ley del coseno (Unidades 2 y 3)'],
        ]),
        diagram(fig(obt, 'Triángulo oblicuángulo obtusángulo de lados 7, 9 y 12'), `Un triángulo oblicuángulo (obtusángulo): $C\\approx ${n(obt.C, 1)}°$. No tiene hipotenusa ni catetos.`),
        p('Esta división explica por qué existen las leyes del seno y del coseno: las razones entre catetos e hipotenusa solo describen el triángulo rectángulo, y para los demás hace falta una herramienta que no dependa de un ángulo recto.'),
        h('Suma de los ángulos interiores'),
        def('Suma de los ángulos interiores', 'En todo triángulo $ABC$ se cumple $A+B+C=180°$.'),
        proof('Por qué los ángulos suman 180°', [
          { text: 'Por el vértice $C$ se traza una recta paralela al lado $AB$.' },
          { text: 'Los ángulos que esa recta forma con los lados $CA$ y $CB$ son iguales a $A$ y $B$ por ser ángulos alternos internos entre paralelas.' },
          { text: 'Junto con el ángulo $C$, los tres ángulos forman un ángulo llano sobre la recta paralela:', tex: [String.raw`A+C+B=180^{\circ}`] },
        ]),
        p('El ángulo exterior en un vértice es el que forma un lado con la prolongación del otro. Como el interior y el exterior son suplementarios, el exterior en $C$ vale $180°-C=A+B$: **un ángulo exterior es igual a la suma de los dos interiores no adyacentes.**'),
        example(
          'Ángulos en proporción',
          'Los ángulos de un triángulo están en la razón $2:3:4$. Calcula cada uno.',
          [
            { title: 'Planteamiento', text: 'Los ángulos son $2k$, $3k$ y $4k$ para algún valor $k$, y suman 180°.' },
            { title: 'Cálculo', tex: [String.raw`2k+3k+4k=180^{\circ}\;\Rightarrow\; 9k=180^{\circ}\;\Rightarrow\; k=20^{\circ}`] },
            { title: 'Resultado', text: 'Los ángulos miden $40°$, $60°$ y $80°$.' },
          ],
          fig(T1, 'Triángulo con ángulos de 40°, 60° y 80°'),
        ),
        example(
          'Triángulo isósceles',
          'En un triángulo isósceles, el ángulo entre los lados iguales mide $40°$. ¿Cuánto miden los otros dos?',
          [
            { title: 'Planteamiento', text: 'Los ángulos opuestos a los lados iguales son iguales; llamemos $x$ a cada uno.' },
            { title: 'Cálculo', tex: [String.raw`40^{\circ}+2x=180^{\circ}\;\Rightarrow\; x=70^{\circ}`] },
          ],
        ),
        error(
          'Creer que "isósceles" y "rectángulo" se excluyen',
          'Decir que un triángulo con un ángulo recto no puede ser isósceles.',
          'Las dos clasificaciones son independientes: el triángulo de ángulos 45°, 45° y 90° es a la vez isósceles y rectángulo.',
          'Clasificar por lados y por ángulos por separado.',
        ),
        error(
          'Suponer que dos ángulos pueden sumar más de 180°',
          'Aceptar un triángulo con ángulos de 100° y 85°.',
          'Entre los dos ya suman 185°, y el tercero quedaría negativo.',
          'Comprobar que la suma de dos ángulos sea menor que 180°.',
        ),
        closing('Tres vértices, tres lados, tres ángulos que siempre suman 180°: con estos elementos y su clasificación empieza todo cálculo con triángulos.'),
      ],
    } satisfies Lesson
  })(),

  /* 3 ───────────── Razones trigonométricas básicas ───────────── */
  (() => {
    const T = solveSSS(3, 4, 5)! // A opuesto a 3
    const ladder = 5 * sin(65)
    const baseL = 5 * cos(65)
    const R = solveAngleAngleSide(35, 55, { name: 'c', value: 10 })!
    const to = (g: number) => n((g * Math.PI) / 180, 4)
    return {
      title: 'Razones trigonométricas básicas',
      cites: ['openstaxAT'],
      blocks: [
        p('Una **razón** es un cociente entre dos cantidades. En un triángulo rectángulo, las razones entre sus lados dependen solo del ángulo agudo considerado; a las más importantes se les da nombre propio. Antes de definirlas conviene recordar cómo se mide el ángulo.'),
        h('Medir el ángulo: grados y radianes'),
        def('Grado', 'Un grado ($1°$) es $\\tfrac{1}{360}$ de una vuelta completa. Una vuelta mide 360°, un ángulo llano 180° y un ángulo recto 90°.'),
        def('Radián', 'La medida en radianes de un ángulo central es el cociente entre la longitud del arco que abarca y el radio de la circunferencia: $\\theta=\\dfrac{s}{r}$. Un radián es el ángulo cuyo arco mide exactamente un radio.'),
        p('Como una vuelta completa abarca un arco de longitud $2\\pi r$, una vuelta mide $2\\pi$ radianes, y por tanto $180°$ equivalen a $\\pi$ radianes.'),
        formula([String.raw`\dfrac{\text{grados}}{180}=\dfrac{\text{radianes}}{\pi}`, String.raw`\text{rad}=\text{grados}\cdot\dfrac{\pi}{180},\qquad \text{grados}=\text{rad}\cdot\dfrac{180}{\pi}`], 'Conversión entre grados y radianes'),
        table(['Grados', 'Radianes (exacto)', 'Radianes (decimal)'], [
          ['30°', '$\\pi/6$', to(30)],
          ['45°', '$\\pi/4$', to(45)],
          ['60°', '$\\pi/3$', to(60)],
          ['90°', '$\\pi/2$', to(90)],
          ['180°', '$\\pi$', to(180)],
          ['360°', '$2\\pi$', to(360)],
        ]),
        example(
          'Convertir entre unidades',
          'Expresa $75°$ en radianes y $2$ rad en grados.',
          [
            { title: '75° a radianes', tex: [String.raw`75\cdot\dfrac{\pi}{180}=\dfrac{5\pi}{12}\approx ${t((75 * Math.PI) / 180, 4)}\ \text{rad}`] },
            { title: '2 rad a grados', tex: [String.raw`2\cdot\dfrac{180}{\pi}\approx ${t(deg(2), 2)}${DEG}`] },
          ],
        ),
        h('Seno, coseno y tangente'),
        def('Razones trigonométricas en un triángulo rectángulo', 'Para un ángulo agudo $\\theta$ de un triángulo rectángulo, con cateto opuesto, cateto adyacente e hipotenusa:', [
          String.raw`\operatorname{sen}\theta=\dfrac{\text{opuesto}}{\text{hipotenusa}},\quad \cos\theta=\dfrac{\text{adyacente}}{\text{hipotenusa}},\quad \operatorname{tan}\theta=\dfrac{\text{opuesto}}{\text{adyacente}}`,
        ]),
        p('Una regla para recordarlas es *SOH-CAH-TOA*: **S**eno = **O**puesto sobre **H**ipotenusa; **C**oseno = **A**dyacente sobre **H**ipotenusa; **T**angente = **O**puesto sobre **A**dyacente.'),
        diagram(fig(T, 'Triángulo rectángulo 3-4-5'), 'Triángulo rectángulo de catetos 3 y 4 e hipotenusa 5. El ángulo $A$ es opuesto al cateto de longitud 3.'),
        example(
          'Las tres razones en el triángulo 3–4–5',
          'Calcula $\\operatorname{sen}A$, $\\cos A$ y $\\operatorname{tan}A$ para el ángulo $A$ opuesto al cateto 3.',
          [
            { title: 'Lados respecto de A', text: 'Opuesto = 3, adyacente = 4, hipotenusa = 5.' },
            { title: 'Razones', tex: [String.raw`\operatorname{sen}A=\dfrac{3}{5}=0{,}6,\quad \cos A=\dfrac{4}{5}=0{,}8,\quad \operatorname{tan}A=\dfrac{3}{4}=0{,}75`] },
            { title: 'Ángulo', text: `Con la función inversa, $A=\\operatorname{sen}^{-1}(0{,}6)\\approx ${n(T.A, 2)}°$.` },
          ],
        ),
        h('Valores de los ángulos especiales'),
        table(['$\\theta$', '$\\operatorname{sen}\\theta$', '$\\cos\\theta$', '$\\operatorname{tan}\\theta$'], [
          ['30°', '$\\tfrac12$', '$\\tfrac{\\sqrt3}{2}$', '$\\tfrac{\\sqrt3}{3}$'],
          ['45°', '$\\tfrac{\\sqrt2}{2}$', '$\\tfrac{\\sqrt2}{2}$', '$1$'],
          ['60°', '$\\tfrac{\\sqrt3}{2}$', '$\\tfrac12$', '$\\sqrt3$'],
        ]),
        h('Relaciones entre los lados y entre las razones'),
        p('Los lados de un triángulo rectángulo cumplen el teorema de Pitágoras, $a^{2}+b^{2}=c^{2}$, y de él se deducen relaciones entre las razones. Los dos ángulos agudos son complementarios ($A+B=90°$), por lo que el seno de un ángulo es el coseno de su complemento: $\\operatorname{sen}A=\\cos(90°-A)$.'),
        proof('La identidad fundamental $\\operatorname{sen}^{2}A+\\cos^{2}A=1$', [
          { text: 'En un triángulo rectángulo de catetos $a$ y $b$ e hipotenusa $c$, con $A$ opuesto a $a$:', tex: [String.raw`\operatorname{sen}A=\dfrac{a}{c},\qquad \cos A=\dfrac{b}{c}`] },
          { text: 'Se suman los cuadrados:', tex: [String.raw`\operatorname{sen}^{2}A+\cos^{2}A=\dfrac{a^{2}+b^{2}}{c^{2}}`] },
          { text: 'Por el teorema de Pitágoras, $a^{2}+b^{2}=c^{2}$, de modo que el cociente vale 1:', tex: [String.raw`\operatorname{sen}^{2}A+\cos^{2}A=1`] },
        ]),
        p('Además, dividiendo $\\operatorname{sen}A$ entre $\\cos A$ se obtiene $\\dfrac{a/c}{b/c}=\\dfrac{a}{b}$, es decir, $\\operatorname{tan}A=\\dfrac{\\operatorname{sen}A}{\\cos A}$.'),
        example(
          'Una escalera apoyada',
          'Una escalera de 5 m forma $65°$ con el suelo. Calcula la altura a la que llega y la distancia de su base a la pared.',
          [
            { title: 'Altura (cateto opuesto)', tex: [String.raw`h=5\operatorname{sen}65^{\circ}\approx ${t(ladder)}\ \text{m}`] },
            { title: 'Distancia (cateto adyacente)', tex: [String.raw`d=5\cos 65^{\circ}\approx ${t(baseL)}\ \text{m}`] },
            { title: 'Comprobación', text: `$h^{2}+d^{2}=${n(ladder * ladder)}+${n(baseL * baseL)}=${n(ladder * ladder + baseL * baseL)}\\approx 25=5^{2}$.` },
          ],
        ),
        h('Preparación para las leyes del seno y del coseno'),
        p('Las leyes del seno y del coseno valen para *todos* los triángulos, incluidos los rectángulos, y reproducen lo que ya se conoce. Con $C=90°$, la ley del seno da $\\dfrac{a}{\\operatorname{sen}A}=\\dfrac{c}{\\operatorname{sen}90°}=c$, es decir, $\\operatorname{sen}A=\\dfrac{a}{c}$: justo la razón "opuesto sobre hipotenusa". Y la ley del coseno con $C=90°$ se reduce al teorema de Pitágoras.'),
        example(
          'Un triángulo rectángulo con la razón y con la ley del seno',
          'En un triángulo con $C=90°$, $A=35°$ y $c=10$, calcula $a$ y $b$ con las razones del triángulo rectángulo y comprueba con la ley del seno.',
          [
            { title: 'Con las razones', tex: [String.raw`a=c\operatorname{sen}A=10\cdot ${t(sin(35), 4)}\approx ${t(10 * sin(35))},\qquad b=c\cos A\approx ${t(10 * cos(35))}`] },
            { title: 'Con la ley del seno', tex: [String.raw`a=\dfrac{c\operatorname{sen}A}{\operatorname{sen}C}=\dfrac{10\cdot\operatorname{sen}35^{\circ}}{1}\approx ${t(R.a)},\qquad b=\dfrac{c\operatorname{sen}B}{\operatorname{sen}C}\approx ${t(R.b)}`] },
            { title: 'Interpretación', text: 'Los dos caminos dan los mismos valores: las razones del triángulo rectángulo son un caso particular de las leyes, que se estudiarán en las Unidades 2 y 3.' },
          ],
          fig(R, 'Triángulo rectángulo con A = 35°, B = 55° y c = 10'),
        ),
        error(
          'Aplicar "opuesto sobre hipotenusa" a un triángulo que no es rectángulo',
          'Calcular el seno de un ángulo de un triángulo oblicuángulo como "cateto opuesto / hipotenusa".',
          'Las palabras *cateto* e *hipotenusa* solo existen en triángulos rectángulos; en un oblicuángulo no hay hipotenusa.',
          'Para triángulos oblicuángulos se usan las leyes del seno y del coseno.',
        ),
        error(
          'Calculadora en el modo equivocado',
          `Calcular $\\operatorname{sen}30$ con la calculadora en radianes y obtener $${n(Math.sin(30), 3)}$.`,
          'En modo radianes, "30" se interpreta como 30 radianes, no como 30 grados.',
          'Revisar el modo: en grados, $\\operatorname{sen}30°=0{,}5$.',
        ),
        closing('Seno, coseno y tangente son tres formas de leer un mismo ángulo en un triángulo rectángulo, y son el punto de partida de las leyes que vienen después.'),
      ],
    } satisfies Lesson
  })(),

  /* 4 ───────────── Relación entre lados y ángulos ───────────── */
  (() => {
    const T1 = solveAngleAngleSide(40, 60, { name: 'c', value: 10 })!
    const rows = [20, 50, 90, 130].map((A) => {
      const tr = solveSAS(5, 7, A)!
      const term = 70 * cos(A)
      const calc = Math.abs(term) < 1e-9 ? '74' : term > 0 ? `74-${t(term, 2)}` : `74+${t(-term, 2)}`
      return [`${A}°`, `$${calc}=${t(tr.a * tr.a, 2)}$`, n(tr.a)]
    })
    const sss = solveSSS(5, 7, 9)!
    const acute = solveSAS(9, 14, 50)! // b = 9, c = 14, A = 50°
    const hh = 9 * sin(50)
    const ad = 9 * cos(50)
    const db = 14 - ad
    return {
      title: 'Relación entre lados y ángulos',
      cites: [],
      blocks: [
        p('Los lados y los ángulos de un triángulo no son independientes: cada ángulo tiene un lado enfrente, y la medida de uno condiciona la del otro. Esta relación, junto con una notación clara, es lo que se necesita para estudiar los triángulos oblicuángulos.'),
        h('Lados y ángulos opuestos'),
        def('Lado opuesto a un ángulo', 'El lado opuesto a un vértice es el que no pasa por él: el segmento que une los otros dos vértices. Si el vértice se llama $A$, su lado opuesto se rotula $a$.'),
        diagram(fig(T1, 'Triángulo ABC con cada lado frente a su vértice'), 'Cada lado se rotula con la minúscula del vértice que tiene enfrente: $a$ frente a $A$, $b$ frente a $B$ y $c$ frente a $C$.'),
        table(['Ángulo', 'Lado opuesto', 'Segmento que lo forma'], [
          ['$A$', '$a$', 'entre los vértices $B$ y $C$'],
          ['$B$', '$b$', 'entre los vértices $A$ y $C$'],
          ['$C$', '$c$', 'entre los vértices $A$ y $B$'],
        ]),
        p('Un truco práctico: tapa un vértice con el dedo y mira el lado que queda justo enfrente. El emparejamiento no depende de la posición del dibujo (arriba, abajo, girado), solo de qué vértice es cuál.'),
        example(
          'Identificar pares en un triángulo con otros nombres',
          'En un triángulo $PQR$, ¿qué lado es opuesto al ángulo $Q$, y a qué ángulo es opuesto el lado $PQ$?',
          [
            { title: 'Lado opuesto a Q', text: 'Es el segmento que no pasa por $Q$: el lado $PR$, que se rotula $q$.' },
            { title: 'Ángulo opuesto al lado PQ', text: 'El lado $PQ$ une $P$ y $Q$, así que el vértice que no toca es $R$: es opuesto al ángulo $R$ y se rotula $r$.' },
          ],
        ),
        h('Notación matemática correcta'),
        table(['Concepto', 'Notación', 'Ejemplo'], [
          ['Vértices y ángulos', 'Letras mayúsculas', '$A$, $B$, $C$ (ángulo interior en cada vértice)'],
          ['Lados (longitudes)', 'Minúsculas de la letra del vértice opuesto', '$a$ es el lado frente a $A$'],
          ['Ángulo con tres puntos', '$\\angle ABC$', 'Ángulo con vértice en $B$'],
          ['Segmento', '$\\overline{AB}$ o simplemente $AB$', 'Segmento entre $A$ y $B$'],
          ['Ángulo genérico', 'Letra griega', '$\\theta$, $\\alpha$, $\\beta$'],
          ['Grados, minutos y segundos', 'grado °, minuto ′, segundo ″', '35° 30′ = 35,5°'],
          ['Congruente, semejante', '$\\cong$, $\\sim$', '$\\triangle ABC\\sim\\triangle DEF$'],
        ]),
        list([
          'En español se escribe **sen**, cos y tan (el símbolo *sin* es la forma inglesa).',
          'El argumento se escribe con su unidad: $\\operatorname{sen}30°$ (grados) o $\\operatorname{sen}\\tfrac{\\pi}{6}$ (radianes).',
          '$\\operatorname{sen}^{2}A$ significa $(\\operatorname{sen}A)^{2}$, no $\\operatorname{sen}(A^{2})$.',
          '$\\operatorname{sen}^{-1}x$ es la función **inversa** del seno (arcoseno), no $\\dfrac{1}{\\operatorname{sen}x}$.',
        ]),
        example(
          'Interpretar y escribir correctamente',
          'Calcula $\\operatorname{sen}^{2}30°$ y convierte $35°\\,30′$ a grados decimales.',
          [
            { title: 'Cuadrado del seno', tex: [String.raw`\operatorname{sen}^{2}30^{\circ}=(\operatorname{sen}30^{\circ})^{2}=(0{,}5)^{2}=0{,}25`] },
            { title: 'Minutos a decimales', tex: [String.raw`35^{\circ}\,30'=\left(35+\dfrac{30}{60}\right)^{\circ}=35{,}5^{\circ}`] },
          ],
        ),
        h('A mayor ángulo, mayor lado opuesto'),
        def('Lado mayor, ángulo mayor', 'En todo triángulo, al lado mayor se opone el ángulo mayor, y al lado menor el ángulo menor. Lados iguales se oponen a ángulos iguales (y recíprocamente): en un triángulo isósceles, los ángulos de la base son iguales.'),
        p('Una imagen útil es la de un compás o unas tijeras: dos varillas de longitudes $b$ y $c$ unidas en un vértice. Cuanto más se abre el ángulo $A$ entre ellas, más lejos quedan sus extremos libres, es decir, mayor es el lado opuesto $a$. Con $b=5$ y $c=7$:'),
        table(['Ángulo A', 'Cálculo de $a^{2}$ (ley del coseno, Unidad 3)', 'Lado $a$'], rows),
        p('La medida del lado opuesto crece con el ángulo, aunque no de forma proporcional. Además, los tres lados siempre cumplen la **desigualdad triangular**: cada lado es menor que la suma de los otros dos. Lo que estas propiedades no dicen es *cuánto* mide cada ángulo en función de los lados: para eso se necesitan las leyes del seno y del coseno.'),
        example(
          'Ordenar los ángulos sin calcular',
          'Un triángulo tiene lados de 5, 7 y 9. Ordena sus ángulos de menor a mayor sin calcular y luego comprueba.',
          [
            { title: 'Sin calcular', text: 'Al lado 5 se opone el ángulo menor y al lado 9 el mayor: $A<B<C$, con $a=5$, $b=7$ y $c=9$.' },
            { title: 'Comprobación', text: `Con la ley del coseno se obtienen $A\\approx ${n(sss.A, 1)}°$, $B\\approx ${n(sss.B, 1)}°$ y $C\\approx ${n(sss.C, 1)}°$: efectivamente $A<B<C$.` },
          ],
          fig(sss, 'Triángulo de lados 5, 7 y 9'),
        ),
        h('Del triángulo oblicuángulo a dos triángulos rectángulos'),
        p('La clave para tratar los triángulos oblicuángulos es una idea sencilla: **la altura los divide en triángulos rectángulos**, donde sí valen el teorema de Pitágoras y las razones trigonométricas. De ahí nacen las demostraciones de las leyes del seno y del coseno.'),
        diagram(fig(acute, 'Triángulo oblicuángulo dividido por su altura', { altitude: true }), 'La altura $h$ desde $C$ divide el triángulo en dos triángulos rectángulos.'),
        example(
          'Resolver un triángulo oblicuángulo con dos triángulos rectángulos',
          'En un triángulo, $b=9$, $c=14$ y $A=50°$. Calcula el lado $a$ usando solo la altura desde $C$, las razones del triángulo rectángulo y Pitágoras.',
          [
            { title: 'Altura y proyección', tex: [String.raw`h=b\operatorname{sen}A=9\operatorname{sen}50^{\circ}\approx ${t(hh, 3)},\qquad AD=b\cos A=9\cos 50^{\circ}\approx ${t(ad, 3)}`] },
            { title: 'Tramo restante', tex: [String.raw`DB=c-AD=14-${t(ad, 3)}\approx ${t(db, 3)}`] },
            { title: 'Pitágoras en el triángulo DBC', tex: [String.raw`a=\sqrt{h^{2}+DB^{2}}=\sqrt{${t(hh * hh, 3)}+${t(db * db, 3)}}\approx ${t(Math.sqrt(hh * hh + db * db))}`] },
            { title: 'Comprobación', text: `Es el mismo valor que entrega la ley del coseno: $a\\approx ${n(acute.a)}$.` },
          ],
          fig(acute, 'Triángulo con b = 9, c = 14 y A = 50°', { altitude: true }),
        ),
        error(
          'Creer que el ángulo opuesto al lado mayor siempre es agudo',
          'Suponer que, en un triángulo, el ángulo mayor nunca puede ser recto ni obtuso.',
          'El ángulo mayor puede ser recto u obtuso: depende de si $c^{2}$ es igual o mayor que $a^{2}+b^{2}$.',
          'Comparar con $a^{2}+b^{2}$ o calcular el coseno.',
        ),
        error(
          'Confundir $\\operatorname{sen}^{-1}x$ con $1/\\operatorname{sen}x$',
          'Escribir $\\operatorname{sen}^{-1}(0{,}5)=\\dfrac{1}{0{,}5}=2$.',
          'El exponente −1 sobre el nombre de una función indica función inversa: $\\operatorname{sen}^{-1}(0{,}5)=30°$, porque $\\operatorname{sen}30°=0{,}5$.',
          'Si se quiere el recíproco, escribir $\\dfrac{1}{\\operatorname{sen}x}$ (cosecante).',
        ),
        closing('Cada ángulo tiene su lado y cada lado su ángulo: con esta pareja bien identificada y la altura como puente hacia los triángulos rectángulos, ya estamos listos para las leyes del seno y del coseno.'),
      ],
    } satisfies Lesson
  })(),
]
