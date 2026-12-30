'use client'

import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { glideDirection, pillBoxFromRects, type PillBox } from '@/lib/tab-pill'

type Item = {
  key: string
  label: ReactNode
  pressed: boolean
  onSelect: () => void
}

export default function TabPillGlide({
  items,
  ariaLabel,
  className = '',
  itemClassName = '',
}: {
  items: Item[]
  ariaLabel: string
  className?: string
  itemClassName?: string
}) {
  const trackRef = useRef<HTMLDivElement>(null)
  const itemRefs = useRef<Map<string, HTMLButtonElement>>(new Map())
  const selectedKey = items.find((item) => item.pressed)?.key ?? items[0]?.key ?? ''
  const selectedIndex = Math.max(
    0,
    items.findIndex((item) => item.key === selectedKey),
  )
  const prevIndex = useRef(selectedIndex)
  const keys = items.map((item) => item.key).join('|')
  const [box, setBox] = useState<PillBox | null>(null)
  const [dir, setDir] = useState<'forward' | 'back' | 'none'>('none')
  const [ready, setReady] = useState(false)

  const measure = (animate: boolean) => {
    const track = trackRef.current
    const node = itemRefs.current.get(selectedKey)
    if (!track || !node) return
    const trackRect = track.getBoundingClientRect()
    const next = pillBoxFromRects(trackRect, node.getBoundingClientRect())
    if (animate) {
      setDir(glideDirection(prevIndex.current, selectedIndex))
      prevIndex.current = selectedIndex
    } else {
      setDir('none')
    }
    setBox(next)
    setReady(true)
  }

  useLayoutEffect(() => {
    measure(true)
    // selectedKey is the only choice change that should animate the pill.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedKey, selectedIndex, keys])

  useLayoutEffect(() => {
    const track = trackRef.current
    if (!track || typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(() => measure(false))
    observer.observe(track)
    itemRefs.current.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedKey, keys])

  return (
    <div
      ref={trackRef}
      className={`tab-pill-track ${className}`}
      role="group"
      aria-label={ariaLabel}
    >
      {box && (
        <span
          className="tab-pill"
          data-dir={dir}
          data-ready={ready ? 'true' : 'false'}
          aria-hidden="true"
          style={{
            left: box.left,
            top: box.top,
            right: box.right,
            bottom: box.bottom,
          }}
        />
      )}
      {items.map((item) => (
        <button
          key={item.key}
          type="button"
          aria-pressed={item.pressed}
          ref={(node) => {
            if (node) itemRefs.current.set(item.key, node)
            else itemRefs.current.delete(item.key)
          }}
          onClick={item.onSelect}
          className={`tab-pill-item ${item.pressed ? 'is-selected' : ''} ${itemClassName}`}
        >
          {item.pressed && (
            <span className="tab-pill-check" aria-hidden="true">
              <svg viewBox="0 0 16 16" width="14" height="14" fill="none">
                <path
                  d="M3.2 8.2 6.4 11.3 12.8 4.6"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          )}
          {item.label}
        </button>
      ))}
    </div>
  )
}
