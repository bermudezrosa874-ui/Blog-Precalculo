import { useState } from 'react'
import { Page } from '../layout/Page'
import videoPropioThumbnail from '../assets/video-propio-thumbnail.png'

const videos = [
  {
    title: 'Video educativo',
    url: 'https://youtu.be/SbFetGnLdr8?si=NmQOo7PBvHOroW-r',
    thumbnail: 'https://img.youtube.com/vi/SbFetGnLdr8/hqdefault.jpg',
  },
  {
    title: 'Video propio',
    url: 'https://1drv.ms/v/c/fd53c6ee3b179ce6/IQB6zGnQi9n4QbDCP8i5koLzAeY8vVVf5IihA6qi0vlab3o?e=FehMuS',
    thumbnail: videoPropioThumbnail,
  },
]

export function Videoteca() {
  const [selected, setSelected] = useState(0)
  const video = videos[selected]

  return (
    <Page title="Videoteca educativa">
      <div className="card-gold overflow-hidden p-4 sm:p-5">
        <a
          href={video.url}
          target="_blank"
          rel="noreferrer"
          aria-label={`Abrir ${video.title}`}
          className="group relative block aspect-video w-full overflow-hidden rounded-xl bg-navy focus-visible:outline focus-visible:outline-4 focus-visible:outline-gold"
        >
          {video.thumbnail ? (
            <img src={video.thumbnail} alt={`Miniatura de ${video.title}`} className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-navy via-[#273b59] to-navy text-ivory">
              <span className="font-display text-2xl font-bold sm:text-4xl">{video.title}</span>
            </div>
          )}
          <span className="absolute inset-0 flex items-center justify-center bg-navy/10 transition group-hover:bg-navy/50 group-focus-visible:bg-navy/50">
            <span className="rounded-full bg-gold-soft px-7 py-3 font-display text-lg font-semibold text-navy opacity-0 shadow-md transition group-hover:opacity-100 group-focus-visible:opacity-100">
              Abrir video
            </span>
          </span>
        </a>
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
          </div>
        </div>
      </div>
    </Page>
  )
}
