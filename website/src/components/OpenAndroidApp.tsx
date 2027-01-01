'use client'

import { useEffect, useState } from 'react'
import { androidAppHref } from '@/lib/app-links'

export default function OpenAndroidApp({
  token,
  type,
  groupId,
}: {
  token?: string
  type?: string
  groupId?: string
}) {
  const [android, setAndroid] = useState(false)

  useEffect(() => {
    setAndroid(/Android/i.test(navigator.userAgent))
  }, [])

  if (!android) return null

  return (
    <div className="relative mt-6 flex justify-center">
      <a href={androidAppHref({ token, type, groupId })} className="btn-wax">
        Open in the Remain Faithful app
      </a>
    </div>
  )
}
