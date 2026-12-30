import type { Metadata } from 'next'
import InviteLanding from '@/components/InviteLanding'

export const metadata: Metadata = {
  title: 'Join a group',
  description: 'How to join a Remain Faithful accountability group.',
  robots: { index: false, follow: false },
  referrer: 'no-referrer',
  alternates: { canonical: 'https://www.remainfaithful.com/join' },
}

// Shared from the app's Group tab invite sheet (www.remainfaithful.com/join/{groupId}).
// The id is not displayed or used.
export default async function JoinGroupPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  return <InviteLanding variant="link" groupId={id} />
}
