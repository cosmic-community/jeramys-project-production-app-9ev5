import { createBucketClient } from '@cosmicjs/sdk'
import { cache } from 'react'
import { getCosmic } from '@/lib/cosmic-preview'
import { getImageUrl, getMetafieldValue } from '@/lib/metafield'
import type { AnswerLetter, Category, CosmicCategory, CosmicQuestion, QuizQuestion } from '@/types'

export { getMetafieldValue }

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
  writeKey: process.env.COSMIC_WRITE_KEY as string,
})

const PAGE_SIZE = 500
const LETTERS: AnswerLetter[] = ['A', 'B', 'C', 'D']

function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error
}

async function findAll<T>(query: Record<string, string>): Promise<T[]> {
  const { cosmic: client, previewToken } = await getCosmic()
  const items: T[] = []

  try {
    for (let skip = 0; ; skip += PAGE_SIZE) {
      const request = client.objects
        .find(query)
        .props(['id', 'slug', 'title', 'metadata'])
        .depth(1)
        .limit(PAGE_SIZE)
        .skip(skip)
      const response = previewToken ? await request.status('any') : await request
      const objects = response.objects as T[]
      items.push(...objects)
      if (objects.length < PAGE_SIZE) break
    }
  } catch (error) {
    // Cosmic returns 404 when nothing is found
    if (!(hasStatus(error) && error.status === 404)) {
      throw new Error('Не удалось загрузить данные')
    }
  }

  return items
}

function toCategory(object: CosmicCategory): Category {
  return {
    id: object.id,
    slug: object.slug,
    name: getMetafieldValue(object.metadata?.name) || object.title,
    description: getMetafieldValue(object.metadata?.description),
    cover: getImageUrl(object.metadata?.cover),
  }
}

function toQuestion(object: CosmicQuestion): QuizQuestion | null {
  const metadata = object.metadata ?? {}
  const rawOptions: Record<AnswerLetter, unknown> = {
    A: metadata.option_a,
    B: metadata.option_b,
    C: metadata.option_c,
    D: metadata.option_d,
  }
  const options = LETTERS.map((letter) => ({
    letter,
    text: getMetafieldValue(rawOptions[letter]),
  })).filter((option) => option.text !== '')

  const answer = getMetafieldValue(metadata.correct_answer).trim().toUpperCase()
  const correct = options.find((option) => option.letter === answer)?.letter

  if (!correct || options.length < 2) return null

  const rawPoints = getMetafieldValue(metadata.points)
  const points = Number(rawPoints)
  const category = typeof metadata.category === 'object' ? metadata.category : undefined

  return {
    id: object.id,
    text: getMetafieldValue(metadata.question) || object.title,
    image: getImageUrl(metadata.image),
    options,
    correct,
    categoryId:
      typeof metadata.category === 'string' ? metadata.category : category?.id ?? '',
    categoryName: category
      ? getMetafieldValue(category.metadata?.name) || category.title
      : '',
    difficulty: getMetafieldValue(metadata.difficulty),
    points: rawPoints !== '' && Number.isFinite(points) ? points : 1,
    explanation: getMetafieldValue(metadata.explanation),
  }
}

export async function getCategories(): Promise<Category[]> {
  const objects = await findAll<CosmicCategory>({ type: 'categories' })
  return objects.map(toCategory).sort((a, b) => a.name.localeCompare(b.name, 'ru'))
}

export const getCategoryBySlug = cache(async (slug: string): Promise<Category | null> => {
  const objects = await findAll<CosmicCategory>({ type: 'categories', slug })
  const first = objects[0]
  return first ? toCategory(first) : null
})

export async function getQuestions(categoryId?: string): Promise<QuizQuestion[]> {
  const query: Record<string, string> = { type: 'questions' }
  if (categoryId) query['metadata.category'] = categoryId

  const objects = await findAll<CosmicQuestion>(query)
  return objects
    .map(toQuestion)
    .filter((question): question is QuizQuestion => question !== null)
}