import Link from 'next/link'

interface QuizResultsProps {
  title?: string
  score?: number
  points?: number
  maxScore?: number
  maxPoints?: number
  totalPoints?: number
  correct?: unknown
  correctCount?: number
  total?: number
  totalQuestions?: number
  onRestart?: () => void
  onReplay?: () => void
  onRetry?: () => void
  [key: string]: unknown
}

export default function QuizResults({
  title,
  score,
  points,
  maxScore,
  maxPoints,
  totalPoints,
  correct,
  correctCount,
  total,
  totalQuestions,
  onRestart,
  onReplay,
  onRetry,
}: QuizResultsProps) {
  const right = correctCount ?? (typeof correct === 'number' ? correct : undefined)
  const count = total ?? totalQuestions
  const earned = score ?? points
  const max = maxScore ?? maxPoints ?? totalPoints
  const restart = onRestart ?? onReplay ?? onRetry

  const ratio =
    right !== undefined && count
      ? right / count
      : earned !== undefined && max
        ? earned / max
        : undefined

  const emoji = ratio === undefined ? '🎉' : ratio >= 0.8 ? '🏆' : ratio >= 0.5 ? '👍' : '💪'

  return (
    <div className="mx-auto max-w-md rounded-2xl border border-gray-200 bg-white p-8 text-center text-gray-900 shadow-sm">
      <div className="mb-4 text-6xl" aria-hidden="true">
        {emoji}
      </div>
      <h2 className="text-2xl font-bold">Игра окончена!</h2>
      {title && <p className="mt-1 text-gray-600">{title}</p>}
      {right !== undefined && count !== undefined && (
        <p className="mt-6 text-lg">
          Правильных ответов: <strong>{right}</strong> из <strong>{count}</strong>
        </p>
      )}
      {earned !== undefined && (
        <p className="mt-2 text-3xl font-extrabold text-indigo-600">
          {earned}
          {max !== undefined && ` / ${max}`}
          <span className="ml-2 text-base font-medium text-gray-500">очков</span>
        </p>
      )}
      <div className="mt-8 flex flex-col gap-3">
        {restart && (
          <button
            type="button"
            onClick={() => restart()}
            className="rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-indigo-700"
          >
            Играть ещё раз
          </button>
        )}
        <Link
          href="/"
          className="rounded-xl border border-gray-200 px-6 py-3 font-semibold text-gray-700 transition-colors hover:bg-gray-50"
        >
          К категориям
        </Link>
      </div>
    </div>
  )
}