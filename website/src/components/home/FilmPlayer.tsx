'use client'

import { useEffect, useRef, useState } from 'react'

type Props = { src: string; poster: string; captions?: string }

export default function FilmPlayer({ src, poster, captions }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [started, setStarted] = useState(false)
  const [ready, setReady] = useState(false)

  useEffect(() => setReady(true), [])

  function play() {
    setStarted(true)
    const video = videoRef.current
    if (!video) return
    video.focus()
    video.play().catch(() => {
      // The browser declined to start playback. The native controls are showing now.
    })
  }

  return (
    <div className="film">
      {/* Native controls stay on until the page is interactive, so the film plays without JavaScript. */}
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        preload="none"
        playsInline
        controls={started || !ready}
        aria-label="Remain Faithful explainer film"
        onPlay={() => setStarted(true)}
      >
        {captions && <track kind="captions" src={captions} srcLang="en" label="English" default />}
      </video>
      {ready && !started && (
        <button type="button" className="film-play" onClick={play} aria-label="Play the Remain Faithful film">
          <span className="film-play-mark">
            <svg width="38%" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M7.5 4.2v15.6a.9.9 0 0 0 1.37.77l12.6-7.8a.9.9 0 0 0 0-1.54L8.87 3.43A.9.9 0 0 0 7.5 4.2z" />
            </svg>
          </span>
        </button>
      )}
    </div>
  )
}
