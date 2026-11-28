import { Fragment } from 'react'
import katex from 'katex'

/** Texto con `$…$` (matemática en línea, KaTeX) y `*…*` (cursiva) / `**…**` (negrita). */
export function RichText({ text }: { text: string }) {
  const parts = text.split('$')
  return (
    <>
      {parts.map((seg, i) => {
        if (i % 2 === 1) {
          // KaTeX no reconoce el carácter «′» (prima tipográfica); en TeX se escribe '.
          const html = katex.renderToString(seg.replace(/′/g, "'"), { displayMode: false, throwOnError: false, output: 'htmlAndMathml' })
          return <span key={i} dangerouslySetInnerHTML={{ __html: html }} />
        }
        return (
          <Fragment key={i}>
            {seg.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/).map((piece, j) => {
              if (piece.startsWith('**') && piece.endsWith('**') && piece.length > 4) return <strong key={j}>{piece.slice(2, -2)}</strong>
              if (piece.startsWith('*') && piece.endsWith('*') && piece.length > 2) return <em key={j}>{piece.slice(1, -1)}</em>
              return <Fragment key={j}>{piece}</Fragment>
            })}
          </Fragment>
        )
      })}
    </>
  )
}
