'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import QuizResults from '@/components/QuizResults'
import { difficultyInfo, plural, shuffle } from '@/lib/utils'
import type { AnswerLetter, QuizQuestion } from '@/types'

interface QuizProps {
  title: string
  initialQuestions: QuizQuestion[]
}

export default function Quiz({ title, initialQuestions }: QuizProps) {
  const [questions, setQuestions] = useState(initialQuestions)
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState<AnswerLetter | null>(null)
  const [score, setScore] = useState(0)
  const [correctCount, setCorrectCount] = useState(0)
  const [finished, setFinished] = useState(false)
  const nextRef = useRef<HTMLButtonElement>(null)

  const question = questions[index]

  const choose = useCallback(
    (letter: AnswerLetter) => {
      if (selected || finished || !question) return
      setSelected(letter)
      if (letter === question.correct) {
        setScore((value) => value + question.points)
        setCorrectCount((value) => value + 1)
      }
    },
    [selected, finished, question]
  )

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return
      const option = question?.options[Number(event.key) - 1]
      if (option) choose(option.letter)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [question, choose])

  useEffect(() => {
    if (selected) nextRef.current?.focus({ preventScroll: true })
  }, [selected])

  const next = () => {
    if (index + 1 >= questions.length) {
      setFinished(true)
    } else {
      setIndex(index + 1)
      setS

<!-- PROGRESS: {"filename":"app/globals.css"} -->