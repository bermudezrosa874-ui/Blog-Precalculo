import { siteConfig } from '../config/siteConfig'
import logoClaro from '../assets/logo-claro.png'

/** Cabecera de identidad pequeña: se muestra sobre cada sección (no sobre la portada). */
export function IdentityHeader() {
  return (
    <div className="flex items-center gap-5 border-b border-gold/40 bg-[#fdf9ee] px-5 py-3 sm:px-8">
      <img src={logoClaro} alt="" className="h-[76px] w-auto shrink-0" />
      <span aria-hidden className="h-14 w-px bg-gold/60" />
      <div className="min-w-0">
        <p className="m-0 font-display text-[1.45rem] font-extrabold leading-[1.1] text-navy">
          {siteConfig.titleLines[0]}
          <br />
          <span className="text-[1.75rem] font-black">{siteConfig.titleLines[1]}</span>
        </p>
      </div>
    </div>
  )
}
