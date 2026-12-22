import { existsSync } from 'node:fs'
import { join } from 'node:path'
import Image from 'next/image'
import Link from 'next/link'
import FilmPlayer from './FilmPlayer'

const FILM = '/video/remain-faithful-explainer.mp4'
const CAPTIONS = '/video/remain-faithful-explainer.vtt'
const POSTER = '/video/remain-faithful-explainer-poster.jpg'

const isPublished = (path: string) => existsSync(join(process.cwd(), 'public', path))

/**
 * The home page is rendered at build time, so this looks in public/video once per build.
 * Adding the MP4 (and an optional .vtt) and deploying is all it takes to publish the film.
 */
export default function ExplainerFilm() {
  return (
    <section id="film" className="scroll-mt-24 pb-[clamp(4.5rem,3rem+6vw,8rem)] pt-16 sm:pt-20" aria-labelledby="film-heading">
      <div className="shell">
        <div className="mb-9 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <h2 id="film-heading" className="title max-w-[14ch]">
            See Remain Faithful in action
          </h2>
          <p className="lede max-w-[44ch] lg:pb-1.5">
            Meet the people side of accountability, and see how the app helps you show up for each other.
          </p>
        </div>

        {isPublished(FILM) ? (
          <FilmPlayer src={FILM} poster={POSTER} captions={isPublished(CAPTIONS) ? CAPTIONS : undefined} />
        ) : (
          <Link href="/app-guide" className="relative block">
            <span className="film block">
            <Image
              src={POSTER}
              alt="Three Remain Faithful screens at first light: the welcome screen, a men's group with five members, and account creation."
              fill
              sizes="(max-width: 1216px) 100vw, 1216px"
            />
            </span>
            <span className="mt-7 block sm:absolute sm:bottom-[7%] sm:left-[5%] sm:mt-0">
              <span className="btn-ghost w-full sm:w-auto sm:!bg-wax sm:!text-paper sm:!shadow-none">
                Tour the app, screen by screen
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </span>
            </span>
          </Link>
        )}
      </div>
    </section>
  )
}
