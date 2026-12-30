import Link from 'next/link'
import type { ReactNode } from 'react'

interface EmptyStateProps {
  title?: string
  message?: string
  description?: string
  text?: string
  emoji?: string
  icon?: ReactNode
  href?: string
  actionHref?: string
  linkText?: string
  actionLabel?: string
  children?: ReactNode
  [key: string]: unknown
}

export default function EmptyState({
  title = 'Здесь пока пусто',
  message,
  description,
  text,
  emoji = '🎲',
  icon,
  href,
  actionHref,
  linkText,
  actionLabel,
  children,
}: EmptyStateProps) {
  const body = message || description || text
  const target = href || actionHref
  const label = linkText || actionLabel

  return (
    <div className="mx-auto my-12 max-w-md rounded-2xl border border-gray-200 bg-white p-8 text-center text-gray-900 shadow-sm">
      <div className="mb-4 text-5xl" aria-hidden="true">
        {icon ?? emoji}
      </div>
      <h2 className="text-2xl font-bold">{title}</h2>
      {body && <p className="mt-2 text-gray-600">{body}</p>}
      {children}
      {(target || label || !children) && (
        <Link
          href={target || '/'}
          className="mt-6 inline-block rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-indigo-700"
        >
          {label || 'На главную'}
        </Link>
      )}
    </div>
  )
}