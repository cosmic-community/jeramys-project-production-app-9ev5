'use client'

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="py-20 text-center">
      <p className="text-5xl">😕</p>
      <h1 className="mt-4 text-2xl font-bold">Что-то пошло не так</h1>
      <p className="mt-2 text-slate-500">Не удалось загрузить страницу.</p>
      <button
        onClick={reset}
        className="mt-6 rounded-full bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700"
      >
        Попробовать снова
      </button>
    </div>
  )
}