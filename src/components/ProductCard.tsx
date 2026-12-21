import { photo, prices } from '../lib/shop'
import type { Product } from '../types'

export function StatusBadge({ status }: { status: Product['status'] }) {
  return (
    <span
      className={`rounded-full px-2.5 py-1 text-[10px] font-bold tracking-wide uppercase ${
        status === 'В наявності' ? 'bg-stock text-white' : 'bg-white text-ink shadow-sm'
      }`}
    >
      {status}
    </span>
  )
}

export function ProductCard({ product, onOpen }: { product: Product; onOpen: () => void }) {
  const { uah, eur } = prices(product)
  return (
    <button onClick={onOpen} className="group flex flex-col text-left">
      <span className="relative block aspect-[4/5] w-full overflow-hidden rounded-2xl bg-soft">
        <img
          src={photo(product.image, 600)}
          alt={`${product.brand} ${product.name}`}
          loading="lazy"
          className="size-full object-cover transition duration-500 group-hover:scale-105"
        />
        <span className="absolute top-2 left-2">
          <StatusBadge status={product.status} />
        </span>
      </span>
      <span className="mt-2 text-[11px] font-bold tracking-widest text-muted uppercase">{product.brand}</span>
      <span className="line-clamp-2 text-sm leading-snug font-medium">{product.name}</span>
      <span className="mt-1 flex flex-wrap items-baseline gap-x-2">
        <span className="font-extrabold">{uah}</span>
        <span className="text-xs text-muted">{eur}</span>
      </span>
      <span className="mt-1 text-xs text-muted">{product.sizes.join(' · ')}</span>
    </button>
  )
}
