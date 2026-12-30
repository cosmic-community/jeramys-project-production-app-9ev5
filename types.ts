export interface CosmicImage {
  url: string
  imgix_url: string
}

export interface CosmicObject {
  id: string
  slug: string
  title: string
  type?: string
}

export interface CosmicCategory extends CosmicObject {
  metadata?: {
    name?: string
    description?: string
    cover?: CosmicImage
  }
}

export interface CosmicQuestion extends CosmicObject {
  metadata?: {
    question?: string
    image?: CosmicImage
    option_a?: string
    option_b?: string
    option_c?: string
    option_d?: string
    correct_answer?: unknown
    category?: CosmicCategory | string
    difficulty?: unknown
    points?: number | string
    explanation?: string
  }
}

export type AnswerLetter = 'A' | 'B' | 'C' | 'D'

export interface Category {
  id: string
  slug: string
  name: string
  description: string
  cover: string
}

export interface QuizQuestion {
  id: string
  text: string
  image: string
  options: { letter: AnswerLetter; text: string }[]
  correct: AnswerLetter
  categoryId: string
  categoryName: string
  difficulty: string
  points: number
  explanation: string
}