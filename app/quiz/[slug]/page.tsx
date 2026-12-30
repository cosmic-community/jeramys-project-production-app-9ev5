// app/quiz/[slug]/page.tsx
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import EmptyState from '@/components/EmptyState'
import Quiz from '@/components/Quiz'
import { getCategoryBySlug, getQuestions } from '@/lib/cosmic'
import { shuffle } from '@/lib/utils'

export const dynamic = 'force-dynamic'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const category = await getCategoryBySlug(slug)
  if (!category) return { title: 'Категория не найдена — Квиз' }

  return {
    title: `${category.name} — Квиз`,
    description: category.description || undefined,
    other: {
      'cosmic-context': JSON.stringify({ object_id: category.id, object_type: 'categories' }),
    },
  }
}

export default async function CategoryQuizPage({ params }: PageProps) {
  const { slug } = await params
  const category = await getCategoryBySlug(slug)
  if (!category) notFound()

  const questions = await getQuestions(category.id)

  if (questions.length === 0) {
    return <EmptyState title={category.name} text="В этой категории пока нет вопросов." />
  }

  return <Quiz key={category.id} title={category.name} initialQuestions={shuffle(questions)} />
}