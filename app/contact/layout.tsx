import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact - Bacchanalian Society',
  description: 'Want more details or need help navigating to how to get tickets? Reach out to us and we will get back to you soon.',
  alternates: { canonical: '/contact' },
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children
}
