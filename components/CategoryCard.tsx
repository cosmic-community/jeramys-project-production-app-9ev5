import Link from 'next/link'
import { plural } from '@/lib/utils'
import type { Category } from '@/types'

export default function CategoryCard({ category, count }: { category: Category; count: number }) {
  const content = (
    <>
      {category.cover ? (
        <img
          src={`${category.cover}?w=800&h=450&fit=crop&auto=format,compress`}
          alt={category.name}
          width={400}
          height={225}
          className="aspect-video w-full object-cover"
        />
      ) : (
        <div className="flex aspect-video w-full items-center justify-center bg-gradient-to-br from-indigo-400 to-fuchsia-400 text-6xl">
          ❓
        </div>
      )}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-bold">{category.name}</h3>
        {category.description && (
          <p className="mt-2 line-clamp-3 text-sm text-slate-500">{category.description}</p>
        )}
        <div className="mt-auto flex items-center justify-between pt-4 text-sm font-semibold">
          <span className="text-slate-400">
            {count} {plural(count, ['вопрос', 'вопроса', 'вопросов'])}
          </span>
          <span className="text-indigo-600">{count > 0 ? 'Играть →' : 'Скоро'}</span>
        </div>
      </div>
    </>
  )

  const className =
    'flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm'

  if (count === 0) {
    return <article className={`${className} opacity-70`}>{content}</article>
  }

  return (
    <Link
      href={`/quiz/${category.slug}`}
      className={`${className} transition hover:-translate-y-1 hover:shadow-xl`}
    >
      {content}
    </Link>
  )
}