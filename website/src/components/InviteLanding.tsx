import Link from 'next/link'
import AppStoreLink from '@/components/AppStoreLink'
import AcceptInviteForm from '@/components/AcceptInviteForm'

export type InviteVariant = 'group' | 'partner' | 'link'

const copy: Record<InviteVariant, { kicker: string; title: string; lede: string; steps: { title: string; body: string }[] }> = {
  group: {
    kicker: 'Group invite',
    title: 'Join your accountability group',
    lede: 'Someone you know invited you to their Remain Faithful group. Accept with the same email, then confirm that email.',
    steps: [
      {
        title: 'Get the app',
        body: 'Remain Faithful is on the App Store for iPhone (iOS 17+).',
      },
      {
        title: 'Create your account with this email',
        body: 'Sign up with the same email this invite was sent to, then open the confirmation email. You join the group as soon as you confirm.',
      },
      {
        title: 'Already have an account',
        body: 'Use the form on this page to sign in and accept the invite.',
      },
    ],
  },
  partner: {
    kicker: 'Partner invite',
    title: 'Accept your partner invite',
    lede: 'Someone you know asked you to be their accountability partner. Accept with the same email, then confirm that email.',
    steps: [
      {
        title: 'Get the app',
        body: 'Remain Faithful is on the App Store for iPhone (iOS 17+).',
      },
      {
        title: 'Create your account with this email',
        body: 'Sign up with the same email this invite was sent to, then open the confirmation email. You are connected as soon as you confirm.',
      },
      {
        title: 'Already have an account',
        body: 'Use the form on this page to sign in and accept the invite.',
      },
    ],
  },
  link: {
    kicker: 'Groups',
    title: 'Join a Remain Faithful group',
    lede: 'Someone wants you in their corner, and they want to be in yours. Here is how to join them.',
    steps: [
      {
        title: 'Get the app',
        body: 'Remain Faithful is on the App Store for iPhone (iOS 17+).',
      },
      {
        title: 'Ask to be invited by email',
        body: 'Send the person who shared this link the email address you will use. They invite you from the Group tab.',
      },
      {
        title: 'Confirm that email',
        body: 'Create the account with that email and confirm it. You join the group as soon as you accept the invite.',
      },
    ],
  },
}

export default function InviteLanding({
  variant,
  token,
}: {
  variant: InviteVariant
  token?: string
}) {
  const c = copy[variant]
  return (
    <section className="sky-page pb-24 pt-28 lg:pt-32">
      <div className="shell max-w-3xl">
        <div className="surface relative overflow-hidden px-6 py-12 sm:px-12 sm:py-14">
          <div className="relative text-center">
            <p className="kicker">{c.kicker}</p>
            <h1 className="title mt-4">{c.title}</h1>
            <p className="lede mx-auto mt-5 max-w-[46ch]">{c.lede}</p>
          </div>

          <ol className="relative mt-10 border-b border-hairline">
            {c.steps.map((step, i) => (
              <li key={step.title} className="grid grid-cols-[2.75rem_minmax(0,1fr)] border-t border-hairline py-6">
                <span className="font-serif text-[1.9rem] font-semibold leading-none text-wax">
                  {i + 1}
                </span>
                <div>
                  <h2 className="heading mb-1.5 !text-[1.3rem]">{step.title}</h2>
                  <p className="leading-relaxed">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>

          <p className="relative mt-8 text-center text-[0.95rem] leading-relaxed text-ink-faint">
            You choose accountability for yourself, and you pick the apps to block on your own iPhone. Your images and screen
            content stay on your phone, and they are never uploaded to the cloud.
          </p>

          {token && variant !== 'link' && (
            <AcceptInviteForm token={token} type={variant === 'group' ? 'group' : 'partner'} />
          )}

          <div className="relative mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <AppStoreLink />
            <Link href="/how-it-works" className="btn-ghost">
              How it works
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
