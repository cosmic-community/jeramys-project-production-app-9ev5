import type { Metadata } from 'next'
import EmptyState from '@/components/EmptyState'
import Quiz from '@/components/Quiz'
import { getQuestions } from '@/lib/cosmic'
import { shuffle } from '@/lib/utils'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = { title: 'Все вопросы — Квиз' }

export default async function PlayAllPage() {
  const questions = await getQuestions()

  if (questions.length === 0) {
    return <EmptyState title="Вопросов пока нет" text="Загляните чуть позже." />
  }

  return <Quiz title="Все вопросы" initialQuestions={shuffle(questions)} />
}