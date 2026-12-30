export default function Loading() {
  return (
    <div className="flex flex-col items-center py-24" role="status">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-indigo-200 border-t-indigo-600" />
      <p className="mt-4 text-slate-500">Загрузка…</p>
    </div>
  )
}