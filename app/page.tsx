import Link from 'next/link'
import CategoryCard from '@/components/CategoryCard'
import EmptyState from '@/components/EmptyState'
import { getCategories, getQuestions } from '@/lib/cosmic'
import { plural } from '@/lib/utils'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const [categories, questions] = await Promise.all([getCategories(), getQuestions()])

  const counts: Record<string, number> = {}
  questions.forEach((question) => {
    counts[question.categoryId] = (counts[question.categoryId] ?? 0) + 1
  })

  return (
    <div className="space-y-10">
      <section className="rounded-3xl bg-gradient-to-br from-indigo-600 to-violet-600 px-6 py-12 text-center text-white shadow-xl sm:py-16">
        <h1 className="text-3xl font-extrabold sm:text-5xl">Проверьте свои знания</h1>
        <p className="mx-auto mt-4 max-w-xl text-indigo-100 sm:text-lg">
          Выберите категорию или сыграйте во все вопросы сразу.
        </p>
        {questions.length > 0 && (
          <Link
            href="/play"
            className="mt-8 inline-block rounded-full bg-white px-7 py-3 font-bold text-indigo-700 shadow-lg transition hover:scale-105"
          >
            Играть во все вопросы · {questions.length}{' '}
            {plural(questions.length, ['вопрос', 'вопроса', 'вопросов'])}
          </Link>
        )}
      </section>

      <section>
        <h2 className="mb-5 text-2xl font-bold">Категории</h2>
        {categories.length === 0 ? (
          <EmptyState title="Категорий пока нет" text="Загляните чуть позже." />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <CategoryCard key={category.id} category={category} count={counts[category.id] ?? 0} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}