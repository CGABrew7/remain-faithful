import ShieldMark from '@/components/ShieldMark'

/*
  Small redraws of real moments in the iPhone app, using the wording in the SwiftUI source.
  Each one is exposed to assistive technology as a single labelled image.
*/

export function Notice({ title, body, when = 'now', className = '' }: {
  title: string
  body: string
  when?: string
  className?: string
}) {
  return (
    <div className={`notice ${className}`}>
      <span className="notice-mark" aria-hidden="true">
        <ShieldMark size={17} />
      </span>
      <span className="min-w-0">
        <span className="block text-[0.95rem] font-semibold leading-tight">{title}</span>
        <span className="mt-0.5 block text-[0.95rem] leading-snug">{body}</span>
      </span>
      <span className="self-start text-[0.8rem] leading-tight text-[#5A6589]">{when}</span>
    </div>
  )
}

export function ShieldPanel() {
  return (
    <div
      className="panel flex h-full min-h-[25rem] flex-col p-6 text-center"
      role="img"
      aria-label="The shield over a chosen app. It reads: Remain Faithful. Your partner is standing with you. The button reads Open Remain Faithful."
    >
      <div className="flex flex-1 flex-col items-center justify-center">
        <span className="grid h-24 w-24 place-items-center rounded-full bg-[#F0D030]/10">
          <span className="grid h-16 w-16 place-items-center rounded-full bg-[#F0D030]/[0.14]">
            <ShieldMark size={30} />
          </span>
        </span>
        <p className="mt-6 font-serif text-[1.7rem] font-semibold leading-tight tracking-[-0.02em]">Remain Faithful</p>
        <p className="mt-2 max-w-[22ch] text-[#C5CBE0]">Your partner is standing with you.</p>
      </div>
      <span className="panel-btn">Open Remain Faithful</span>
    </div>
  )
}

const WAVE = [22, 34, 52, 40, 66, 88, 58, 44, 72, 96, 80, 54, 38, 62, 84, 70, 46, 30, 50, 76, 92, 64, 42, 56, 74, 48, 34, 60, 44, 28, 40, 24]

export function VoicePanel() {
  return (
    <div
      className="panel flex h-full min-h-[25rem] flex-col p-6"
      role="img"
      aria-label="The screen after a blocked app is opened. It plays your own recording under the words Hear why you started, then offers Tell my partner and Not now."
    >
      <p className="font-serif text-[1.45rem] font-semibold leading-tight tracking-[-0.02em]">A blocked app was opened</p>
      <div className="panel-row mt-5 flex flex-1 flex-col justify-center p-5">
        <p className="font-semibold">Hear why you started</p>
        <div className="wave mt-3" aria-hidden="true">
          {WAVE.map((height, i) => (
            <span key={i} className={i < 13 ? 'played' : undefined} style={{ height: `${height}%` }} />
          ))}
        </div>
        <p className="mt-3 flex justify-between text-[0.95rem] tabular-nums text-[#C5CBE0]">
          <span>0:12</span>
          <span>0:31</span>
        </p>
      </div>
      <div className="mt-5 grid gap-2.5">
        <span className="panel-btn">Tell my partner</span>
        <span className="panel-btn panel-btn-quiet">Not now</span>
      </div>
    </div>
  )
}

export function SupportPanel() {
  return (
    <div
      className="panel flex h-full min-h-[25rem] flex-col p-6 text-center"
      role="img"
      aria-label="The support screen. It reads: You Are Not Alone. Your accountability partners want to hear from you right now. The button reads Alert Partners and Group."
    >
      <div className="flex flex-1 flex-col items-center justify-center">
        <span className="relative grid h-24 w-24 place-items-center">
          <span className="pulse absolute inset-0 rounded-full bg-[#8B4FD6]/25" />
          <span className="relative grid h-16 w-16 place-items-center rounded-full bg-[linear-gradient(135deg,#7333B3,#471F80)]">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="#fff" aria-hidden="true">
              <path d="M12 20.6S3.2 15.3 3.2 8.9C3.2 6 5.4 4 8 4c1.7 0 3.2.9 4 2.3C12.8 4.9 14.3 4 16 4c2.6 0 4.8 2 4.8 4.9 0 6.4-8.8 11.7-8.8 11.7z" />
            </svg>
          </span>
        </span>
        <p className="mt-6 font-serif text-[1.7rem] font-semibold leading-tight tracking-[-0.02em]">You Are Not Alone</p>
        <p className="mt-2 max-w-[26ch] text-[#C5CBE0]">
          Your accountability partners want to hear from you right now.
        </p>
      </div>
      <span className="panel-btn">Alert Partners and Group</span>
    </div>
  )
}

export function CheckInPanel() {
  return (
    <div
      className="panel flex h-full flex-col p-5 sm:p-6"
      role="img"
      aria-label="The daily check-in. Three choices: Steady, Asking for support, and Had a slip. Steady is chosen, with a short note and a Send check-in button."
    >
      <div className="grid gap-2">
        {['Steady', 'Asking for support', 'Had a slip'].map((status, i) => (
          <span
            key={status}
            className={`panel-row flex min-h-12 items-center justify-between px-4 font-semibold ${
              i === 0 ? '!bg-[#F0D030]/[0.13] !shadow-[inset_0_0_0_1.5px_#F0D030]' : 'text-[#C5CBE0]'
            }`}
          >
            {status}
            {i === 0 && (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#F0D030" strokeWidth="2.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
            )}
          </span>
        ))}
      </div>
      <p className="panel-row mt-2 px-4 py-3 leading-snug text-[#C5CBE0]">Long day, good evening. Grateful for you guys.</p>
      <div className="mt-auto pt-4">
        <span className="panel-btn">Send check-in</span>
      </div>
    </div>
  )
}

export function DeepScanPanel() {
  return (
    <div
      className="panel flex h-full flex-col p-5 sm:p-6"
      role="img"
      aria-label="The Deep Scan agreement. Partners can receive a category, a severity, a confidence level, a time, and a notice when Deep Scan stops. The buttons read I agree and Not now."
    >
      <p className="font-serif text-[1.35rem] font-semibold tracking-[-0.02em]">Deep Scan sharing</p>
      <p className="mt-2 text-[#C5CBE0]">While you run Deep Scan, your partners can receive:</p>
      <ul className="mt-3">
        {[
          'Category: adult content, gambling, violence, or self-harm',
          'Severity',
          'Confidence: low, medium, or high',
          'Time',
          'A notice when Deep Scan stops',
        ].map((field) => (
          <li key={field} className="flex gap-3 py-1.5 leading-snug">
            <span className="mt-[0.5em] h-1.5 w-1.5 shrink-0 rounded-full bg-[#F0D030]" />
            {field}
          </li>
        ))}
      </ul>
      <div className="mt-auto grid grid-cols-2 gap-2.5 pt-4">
        <span className="panel-btn panel-btn-quiet">Not now</span>
        <span className="panel-btn">I agree</span>
      </div>
    </div>
  )
}

const SEATED = ['M', 'D', 'C', 'J', 'R']
const SEATS = 12

/** Twelve seats, the size of a full group, around one agreement. */
export function CovenantTable() {
  return (
    <div
      className="table-ring"
      role="img"
      aria-label="A round table with twelve seats. Five are taken, and seven are open. The group's covenant sits in the middle."
    >
      {Array.from({ length: SEATS }, (_, i) => {
        const angle = (i / SEATS) * Math.PI * 2
        const style = {
          left: `${(50 + 43.5 * Math.sin(angle)).toFixed(2)}%`,
          top: `${(50 - 43.5 * Math.cos(angle)).toFixed(2)}%`,
        }
        return SEATED[i] ? (
          <span key={i} className="seat" style={style}>{SEATED[i]}</span>
        ) : (
          <span key={i} className="seat seat-open" style={style}>+</span>
        )
      })}
      <div className="table-top">
        <p className="text-[0.95rem] font-semibold text-[#7A5E00]">Group Covenant</p>
        <p className="mt-2 max-w-[17ch] font-serif text-[clamp(1.05rem,0.8rem+1vw,1.45rem)] font-semibold leading-[1.25] tracking-[-0.015em] text-[#12214C]">
          We check in every day, and we answer with grace.
        </p>
      </div>
    </div>
  )
}
