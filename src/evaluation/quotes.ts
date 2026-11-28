/** Banco de frases motivadoras originales (30 o más). Ninguna sustituye ni varía el eslogan oficial. */
export const QUOTES: string[] = [
  'Cada desafío superado y cada error comprendido nos acercan a nuevas formas de aprender.',
  'Equivocarse es parte del camino: lo valioso es detenerse a entender por qué.',
  'Cada triángulo resuelto es una pequeña puerta que se abre hacia ideas más grandes.',
  'Aprender no es llegar primero, es avanzar con curiosidad y constancia.',
  'Detrás de cada respuesta correcta hay una pregunta que alguien se atrevió a hacerse.',
  'Lo que hoy cuesta, mañana se vuelve intuición; sigue practicando.',
  'El razonamiento se fortalece como un músculo: con ejercicio paciente y regular.',
  'Las matemáticas no se memorizan, se descubren; y tú ya estás descubriendo.',
  'Un error bien analizado vale más que un acierto sin reflexión.',
  'La confianza nace de comprobar, una y otra vez, que puedes entender lo que antes parecía lejano.',
  'Cada ángulo cuenta una historia; tu tarea es aprender a leerla.',
  'Preguntar «¿por qué?» es la mejor herramienta de un buen estudiante.',
  'Tu esfuerzo de hoy construye las explicaciones que mañana podrás dar a otros.',
  'No hay prisa: comprender con calma es avanzar con firmeza.',
  'Cada intento te enseña algo que ninguna respuesta copiada podría darte.',
  'Pensar con claridad también se entrena, un problema a la vez.',
  'Que la curiosidad sea siempre tu primer instrumento de medición.',
  'Aprender juntos y en voz alta hace más sólido lo que sabemos.',
  'El camino hacia el entendimiento tiene tramos difíciles, y por eso sus vistas son mejores.',
  'Reconocer lo que aún no dominas ya es un paso hacia dominarlo.',
  'Cada procedimiento que comprendes te deja una herramienta para el siguiente desafío.',
  'Entender es más duradero que recordar: sigue buscando el sentido detrás de cada fórmula.',
  'La constancia convierte los problemas difíciles en retos familiares.',
  'Mirar un problema desde otra perspectiva suele ser el comienzo de su solución.',
  'Tu forma de razonar es única, y cada ejercicio ayuda a afinarla.',
  'Aprender es una conversación entre lo que sabes y lo que te atreves a preguntar.',
  'Cada vez que revisas tu procedimiento, tu pensamiento se vuelve más preciso.',
  'Los grandes descubrimientos empiezan con preguntas pequeñas, como las que hoy te hiciste.',
  'Avanzar paso a paso también es una manera de llegar lejos.',
  'La comprensión se construye con paciencia, y tú ya pusiste los cimientos.',
  'Un buen razonamiento se parece a un buen triángulo: cada parte sostiene a las demás.',
  'Que cada evaluación sea una oportunidad de conocerte mejor como estudiante.',
]

const STORAGE_KEY = 'evaluacion-ultima-frase'

function readLast(): number | null {
  try {
    const v = window.localStorage.getItem(STORAGE_KEY)
    return v === null ? null : Number(v)
  } catch {
    return null
  }
}

function writeLast(i: number) {
  try {
    window.localStorage.setItem(STORAGE_KEY, String(i))
  } catch {
    /* sin almacenamiento disponible: no pasa nada */
  }
}

/** Elige una frase distinta de la última mostrada. `last` explícito permite probarlo sin navegador. */
export function pickQuote(random: () => number = Math.random, last: number | null = readLast()): { index: number; text: string } {
  let index = Math.floor(random() * QUOTES.length)
  if (index === last) index = (index + 1 + Math.floor(random() * (QUOTES.length - 1))) % QUOTES.length
  if (index === last) index = (index + 1) % QUOTES.length
  return { index, text: QUOTES[index] }
}

/** Elige y recuerda la frase para que la siguiente sesión no la repita. */
export function nextQuote(): string {
  const { index, text } = pickQuote()
  writeLast(index)
  return text
}
