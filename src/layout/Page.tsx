import { useEffect, type ReactNode } from 'react'
import { siteConfig } from '../config/siteConfig'
import { IdentityHeader } from './IdentityHeader'

/** Marco común de cada sección: cabecera de identidad pequeña + título + contenido. */
export function Page({
  title,
  intro,
  children,
  max = 'max-w-4xl',
}: {
  title: string
  intro?: ReactNode
  children: ReactNode
  max?: string
}) {
  useEffect(() => {
    document.title = `${title} · ${siteConfig.title}`
  }, [title])

  return (
    <>
      <IdentityHeader />
      <div className={`mx-auto ${max} px-5 py-10 sm:px-8 sm:py-12`}>
        <h1 className="section-title text-[2rem] sm:text-[2.4rem]">{title}</h1>
        <span className="gold-rule mt-3" />
        {intro && <div className="mt-6 text-[1.18rem] leading-[1.7]">{intro}</div>}
        <div className="mt-8">{children}</div>
      </div>
    </>
  )
}
