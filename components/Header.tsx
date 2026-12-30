import Link from 'next/link'

export default function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <Link href="/" className="text-xl font-extrabold text-indigo-700">
          🧠 Квиз
        </Link>
        <nav className="flex gap-4 text-sm font-medium text-slate-600">
          <Link href="/" className="hover:text-indigo-600">
            Категории
          </Link>
          <Link href="/play" className="hover:text-indigo-600">
            Все вопросы
          </Link>
        </nav>
      </div>
    </header>
  )
}