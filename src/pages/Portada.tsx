import { useEffect } from 'react'
import { siteConfig } from '../config/siteConfig'
import { HeroScene } from './HeroScene'

/** Portada principal: solo la escena universitaria, sin contenido informativo debajo. */
export function Portada() {
  useEffect(() => {
    document.title = `${siteConfig.title} · Blog educativo`
  }, [])
  return (
    <div className="hero-stage">
      <HeroScene />
    </div>
  )
}
