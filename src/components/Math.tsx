import katex from 'katex'

/** Fórmula TeX renderizada con KaTeX (salida accesible MathML + HTML). */
export function Math({ tex, display = false }: { tex: string; display?: boolean }) {
  const html = katex.renderToString(tex, { displayMode: display, throwOnError: false, output: 'htmlAndMathml' })
  return <span dangerouslySetInnerHTML={{ __html: html }} />
}
