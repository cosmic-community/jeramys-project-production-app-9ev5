export function plural(count: number, forms: readonly string[]): string
export function plural(count: number, one: string, few: string, many: string): string
export function plural(
  count: number,
  first: string | readonly string[],
  few?: string,
  many?: string
): string {
  const [one = '', two = one, five = two] =
    typeof first === 'string' ? [first, few, many] : first
  const mod100 = Math.abs(count) % 100
  const mod10 = mod100 % 10

  if (mod100 > 10 && mod100 < 20) return five
  if (mod10 === 1) return one
  if (mod10 >= 2 && mod10 <= 4) return two
  return five
}

export function shuffle<T>(items: readonly T[]): T[] {
  return items
    .map((item) => ({ item, order: Math.random() }))
    .sort((a, b) => a.order - b.order)
    .map(({ item }) => item)
}

export function difficultyInfo(difficulty: string): {
  label: string
  className: string
  color: string
} {
  const value = difficulty.trim().toLowerCase()
  const build = (label: string, className: string) => ({ label, className, color: className })

  if (['easy', 'легкий', 'лёгкий', 'легко'].includes(value)) {
    return build('Лёгкий', 'bg-green-100 text-green-800')
  }
  if (['medium', 'средний', 'средне'].includes(value)) {
    return build('Средний', 'bg-yellow-100 text-yellow-800')
  }
  if (['hard', 'сложный', 'сложно', 'трудный'].includes(value)) {
    return build('Сложный', 'bg-red-100 text-red-800')
  }
  return build(difficulty || 'Обычный', 'bg-gray-100 text-gray-800')
}