import { useState } from 'react'

function initials(name) {
  if (!name) return 'CV'
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toLocaleUpperCase('vi-VN'))
    .join('')
}

export default function UserAvatar({ user, size = 'md' }) {
  const [imageFailed, setImageFailed] = useState(false)
  const dimensions = size === 'lg' ? 'size-12 text-sm' : 'size-9 text-[11px]'
  const showImage = user?.photoURL && !imageFailed

  return (
    <span
      className={`${dimensions} flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/15 bg-signal/15 font-bold text-bone`}
      aria-hidden="true"
    >
      {showImage ? (
        <img
          src={user.photoURL}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover"
          onError={() => setImageFailed(true)}
        />
      ) : (
        initials(user?.displayName)
      )}
    </span>
  )
}
