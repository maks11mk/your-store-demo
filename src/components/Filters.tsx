import { CATEGORIES, type Category } from '../types'

export interface FilterState {
  category: Category | 'Всі'
  inStockOnly: boolean
  sizes: string[]
}

interface Props {
  value: FilterState
  sizeOptions: string[]
  onChange: (next: FilterState) => void
}

const chip = (active: boolean) =>
  `h-10 shrink-0 rounded-full border px-4 text-sm font-semibold transition ${
    active ? 'border-ink bg-ink text-white' : 'border-line bg-white hover:border-ink'
  }`

const row = 'no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4'

export function Filters({ value, sizeOptions, onChange }: Props) {
  const toggleSize = (size: string) =>
    onChange({
      ...value,
      sizes: value.sizes.includes(size) ? value.sizes.filter((s) => s !== size) : [...value.sizes, size],
    })

  return (
    <div className="space-y-3">
      <div className={row} role="group" aria-label="Категорії">
        {(['Всі', ...CATEGORIES] as const).map((c) => (
          <button
            key={c}
            className={chip(value.category === c)}
            aria-pressed={value.category === c}
            // Розміри різних категорій несумісні, тому скидаємо їх
            onClick={() => onChange({ ...value, category: c, sizes: [] })}
          >
            {c}
          </button>
        ))}
      </div>

      <label className="flex h-10 w-fit cursor-pointer items-center gap-3 text-sm font-semibold">
        <input
          type="checkbox"
          role="switch"
          className="peer sr-only"
          checked={value.inStockOnly}
          onChange={(e) => onChange({ ...value, inStockOnly: e.target.checked })}
        />
        <span className="relative h-6 w-11 rounded-full bg-line transition peer-checked:bg-stock peer-focus-visible:ring-2 peer-focus-visible:ring-ink after:absolute after:top-0.5 after:left-0.5 after:size-5 after:rounded-full after:bg-white after:shadow after:transition peer-checked:after:translate-x-5" />
        Тільки в наявності
      </label>

      {sizeOptions.length > 0 && (
        <div className={`${row} items-center`} role="group" aria-label="Фільтр за розміром">
          <span className="shrink-0 text-xs font-semibold text-muted uppercase">Розмір</span>
          {sizeOptions.map((s) => (
            <button
              key={s}
              className={`${chip(value.sizes.includes(s))} min-w-11 px-3`}
              aria-pressed={value.sizes.includes(s)}
              onClick={() => toggleSize(s)}
            >
              {s}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
