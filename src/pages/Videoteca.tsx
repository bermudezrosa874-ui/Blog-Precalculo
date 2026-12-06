import { useState } from 'react'
import { Page } from '../layout/Page'

const videos = [
  {
    title: 'Video educativo',
    url: 'https://youtu.be/SbFetGnLdr8?si=NmQOo7PBvHOroW-r',
    embedUrl: 'https://www.youtube-nocookie.com/embed/SbFetGnLdr8',
  },
  {
    title: 'Video propio',
    url: 'https://1drv.ms/v/c/fd53c6ee3b179ce6/IQB6zGnQi9n4QbDCP8i5koLzAeY8vVVf5IihA6qi0vlab3o?e=FehMuS',
    embedUrl: 'https://onedrive.live.com/embed?resid=fd53c6ee3b179ce6%21d1e6c0697a%3F',
  },
]

export function Videoteca() {
  const [selected, setSelected] = useState(0)
  const video = videos[selected]

  return (
    <Page title="Videoteca educativa">
      <div className="card-gold overflow-hidden p-4 sm:p-5">
        <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-navy">
          <iframe
            className="h-full w-full border-0"
            src={video.embedUrl}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
        <div className="px-2 pb-2 pt-5">
          <h2 className="m-0 font-display text-[1.4rem] font-bold text-navy">{video.title}</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            {videos.map((item, index) => (
              <button
                key={item.title}
                type="button"
                onClick={() => setSelected(index)}
                aria-pressed={selected === index}
                className="rounded-full bg-gold-soft px-6 py-3 font-display text-[1.05rem] font-semibold text-navy shadow-md transition hover:bg-gold"
              >
                {item.title}
              </button>
            ))}
            <a
              href={video.url}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-gold px-6 py-3 font-display text-[1.05rem] font-semibold text-navy transition hover:bg-gold/20"
            >
              Abrir video
            </a>
          </div>
        </div>
      </div>
    </Page>
  )
}
