import { siteConfig } from '../config/siteConfig'
import { Math as Tex } from '../components/Math'
import { SmallBook } from '../components/Icons'
import buildingImg from '../assets/building.png'
import booksImg from '../assets/books.png'
import leavesImg from '../assets/leaves.png'
import treeImg from '../assets/tree.png'
import './hero.css'

const GOLD = '#C6A66A'
const NAVY = '#14243D'

/** y = sen(x): ejes y una curva calculada (no dibujada a mano). */
function SineGraph() {
  const pts: string[] = []
  for (let x = 74; x <= 262; x += 2) {
    const y = 74 - 36 * Math.sin((2 * Math.PI * (x - 74)) / 170)
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`)
  }
  return (
    <svg className="abs h-graph hide-sm" viewBox="0 0 300 140" aria-hidden fill="none" stroke={NAVY} strokeWidth="1.6">
      <path d="M74 134V6" />
      <path d="m70 14 4-9 4 9" fill={NAVY} />
      <path d="M68 74H276" />
      <path d="m268 70 9 4-9 4" fill={NAVY} />
      <path d="M70 38h8M70 110h8" strokeWidth="1.2" />
      <polyline points={pts.join(' ')} stroke="#12213a" strokeWidth="1.8" />
      <g fill={NAVY} stroke="none" fontFamily="EB Garamond, serif" fontStyle="italic" fontSize="17">
        <text x="56" y="14">y</text>
        <text x="55" y="44" textAnchor="end" fontStyle="normal">1</text>
        <text x="56" y="116" textAnchor="end" fontStyle="normal">−1</text>
        <text x="279" y="82">x</text>
        <text x="172" y="30">y = sen(x)</text>
      </g>
    </svg>
  )
}

function UnitCircle() {
  const a = (38 * Math.PI) / 180
  const ex = 80 + 68 * Math.cos(a)
  const ey = 82 - 68 * Math.sin(a)
  const ax = 80 + 22 * Math.cos(a)
  const ay = 82 - 22 * Math.sin(a)
  return (
    <svg className="abs h-circle hide-sm" viewBox="0 0 165 163" aria-hidden fill="none" stroke={GOLD} strokeWidth="1.4">
      <circle cx="80" cy="82" r="68" />
      <path d="M6 82H158" />
      <path d="m152 78 7 4-7 4" fill={GOLD} />
      <path d="M80 8V156" />
      <path d="m76 14 4-8 4 8" fill={GOLD} />
      <path d={`M80 82 L${ex.toFixed(1)} ${ey.toFixed(1)}`} />
      <path d={`M102 82 A22 22 0 0 0 ${ax.toFixed(1)} ${ay.toFixed(1)}`} />
      <text x="108" y="78" fill={NAVY} stroke="none" fontFamily="Playfair Display, serif" fontStyle="italic" fontSize="15">θ</text>
    </svg>
  )
}

/** Triángulo rectángulo ABC con ángulo θ en B. Coordenadas coherentes con c² = a² + b². */
function Triangle() {
  const A = [40, 20], C = [40, 213], B = [255, 213]
  const r = 62
  const th = Math.atan2(C[1] - A[1], B[0] - C[0]) // ángulo en B
  const px = B[0] - r * Math.cos(th)
  const py = B[1] - r * Math.sin(th)
  return (
    <svg className="abs h-triangle triangle-wrap" viewBox="0 0 300 255" role="img" aria-label="Triángulo rectángulo ABC con ángulo θ en B">
      <path d={`M${A} L${C} L${B} Z`} fill="rgba(252,238,196,0.55)" stroke={NAVY} strokeWidth="2.6" strokeLinejoin="round" />
      <path d={`M${B} L${B[0] - r} ${B[1]} A${r} ${r} 0 0 1 ${px.toFixed(1)} ${py.toFixed(1)} Z`} fill="#F2C75C" stroke={GOLD} strokeWidth="1" />
      <path d="M40 189H64V213" fill="none" stroke={NAVY} strokeWidth="1.8" />
      <g fill={NAVY} fontFamily="Playfair Display, serif" fontStyle="italic" fontSize="26" textAnchor="middle">
        <text x="26" y="20">A</text>
        <text x="274" y="224">B</text>
        <text x="22" y="232">C</text>
        <text x="20" y="128" fontSize="25">b</text>
        <text x="162" y="104" fontSize="25">c</text>
        <text x="147" y="240" fontSize="25">a</text>
        <text x="178" y="192" fontSize="26">θ</text>
      </g>
    </svg>
  )
}

export function HeroScene() {
  return (
    <section className="hero" aria-labelledby="titulo-portada">
      {/* Fondo fotográfico: recortes de la imagen de referencia aprobada */}
      <img className="photo abs h-tree hide-sm" src={treeImg} alt="" />
      <img className="photo abs h-leaves hide-sm" src={leavesImg} alt="" />
      <img className="photo abs h-building hide-sm" src={buildingImg} alt="" />

      {/* Arcos dorados de acento */}
      <svg className="abs h-arc2 hide-sm" viewBox="0 0 120 120" aria-hidden fill="none" stroke={GOLD} strokeWidth="1.2" opacity="0.7">
        <path d="M0 40C40 30 80 60 118 118" />
      </svg>

      <SineGraph />
      <div className="abs hero-ratios hide-sm" aria-label="Razones trigonométricas">
        <Tex tex={String.raw`\operatorname{sen}\,\theta=\dfrac{\mathit{op}}{\mathit{hip}}`} />
        <Tex tex={String.raw`\cos\theta=\dfrac{\mathit{ady}}{\mathit{hip}}`} />
        <Tex tex={String.raw`\tan\theta=\dfrac{\mathit{op}}{\mathit{ady}}`} />
      </div>
      <UnitCircle />

      <div className="abs hero-title">
        <h1 id="titulo-portada">
          <span className="l1">{siteConfig.titleLines[0]}</span>
          <span className="l2">{siteConfig.titleLines[1]}</span>
        </h1>
      </div>
      <div className="abs hero-ornament" aria-hidden>
        <span className="line" />
        <SmallBook />
        <span className="line" />
      </div>
      <p className="abs hero-slogan">{siteConfig.slogan}</p>

      <Triangle />
      <div className="abs hero-formula">
        <Tex tex="c^{2}=a^{2}+b^{2}" />
      </div>

      <img className="photo abs h-books books" src={booksImg} alt="" />
    </section>
  )
}
