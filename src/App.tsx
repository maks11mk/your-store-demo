import { useEffect, useState } from 'react'
import { Filters, type FilterState } from './components/Filters'
import { Header } from './components/Header'
import { ProductCard } from './components/ProductCard'
import { ProductModal } from './components/ProductModal'
import { config } from './config'
import data from './data/products.json'
import { shopName } from './lib/shop'
import { ONE_SIZE, type Product } from './types'

const products = data as Product[]
const EMPTY: FilterState = { category: 'Всі', inStockOnly: false, sizes: [] }
const LETTERS = ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL']

// Числові розміри — за зростанням, потім літерні
const sizeRank = (s: string) => (LETTERS.includes(s) ? 1000 + LETTERS.indexOf(s) : parseFloat(s))

// Відкритий товар зберігаємо в адресі (#id): працює кнопка "Назад" і посилання на товар
function useHash() {
  const [hash, setHash] = useState(location.hash)
  useEffect(() => {
    const sync = () => setHash(location.hash)
    addEventListener('popstate', sync)
    addEventListener('hashchange', sync)
    return () => {
      removeEventListener('popstate', sync)
      removeEventListener('hashchange', sync)
    }
  }, [])
  return [hash.slice(1), setHash] as const
}

export default function App() {
  const [query, setQuery] = useState('')
  const [filters, setFilters] = useState(EMPTY)
  const [openId, setHash] = useHash()

  const inCategory = products.filter((p) => filters.category === 'Всі' || p.category === filters.category)
  const sizeOptions = [...new Set(inCategory.flatMap((p) => p.sizes))]
    .filter((s) => s !== ONE_SIZE)
    .sort((a, b) => sizeRank(a) - sizeRank(b))

  const needle = query.trim().toLowerCase()
  const visible = inCategory.filter(
    (p) =>
      (!filters.inStockOnly || p.status === 'В наявності') &&
      (!filters.sizes.length || p.sizes.some((s) => filters.sizes.includes(s))) &&
      `${p.brand} ${p.name}`.toLowerCase().includes(needle),
  )

  const open = (id: string) => {
    history.pushState({ modal: true }, '', `#${id}`)
    setHash(`#${id}`)
  }

  const close = () => {
    if (history.state?.modal) history.back()
    else {
      history.replaceState(null, '', location.pathname + location.search)
      setHash('')
    }
  }

  const selected = products.find((p) => p.id === openId)

  return (
    <>
      <Header query={query} onQuery={setQuery} />

      <main className="mx-auto max-w-6xl px-4 py-4">
        <Filters value={filters} sizeOptions={sizeOptions} onChange={setFilters} />

        <p className="my-4 text-xs text-muted">Знайдено товарів: {visible.length}</p>

        {visible.length ? (
          <div className="grid grid-cols-2 gap-x-3 gap-y-6 lg:grid-cols-4 lg:gap-x-5">
            {visible.map((p) => (
              <ProductCard key={p.id} product={p} onOpen={() => open(p.id)} />
            ))}
          </div>
        ) : (
          <div className="py-16 text-center">
            <p className="font-bold">Нічого не знайшли 🤷</p>
            <button
              className="mt-4 h-11 rounded-full bg-ink px-6 text-sm font-bold text-white"
              onClick={() => {
                setFilters(EMPTY)
                setQuery('')
              }}
            >
              Скинути фільтри
            </button>
          </div>
        )}
      </main>

      <footer className="mt-8 bg-ink px-4 py-8 text-center text-sm text-white">
        <p className="text-lg font-black">{shopName}</p>
        <p className="mx-auto mt-2 max-w-sm text-white/70">{config.description}</p>
        <p className="mt-2 text-white/70">📍 Шоурум у м. {config.city}</p>
      </footer>

      {selected && <ProductModal key={selected.id} product={selected} onClose={close} />}
    </>
  )
}
