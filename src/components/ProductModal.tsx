import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { config } from '../config'
import { copyText, orderText, photo, prices } from '../lib/shop'
import { ONE_SIZE, type Product } from '../types'
import { InstagramIcon, TelegramIcon } from './Icons'
import { StatusBadge } from './ProductCard'

export function ProductModal({ product, onClose }: { product: Product; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  const [size, setSize] = useState(product.sizes.length === 1 ? product.sizes[0] : '')
  const [notice, setNotice] = useState('')
  const { uah, eur } = prices(product)
  const text = size ? orderText(product, size) : ''

  useEffect(() => {
    ref.current?.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  // Це звичайне посилання, тому браузер не блокує відкриття месенджера
  const order = async (e: MouseEvent) => {
    if (!size) {
      e.preventDefault()
      setNotice('Спочатку оберіть розмір 👆')
      return
    }
    const ok = await copyText(text)
    setNotice(ok ? '✅ Текст замовлення скопійовано — вставте його в чат' : `Скопіюйте текст вручну:\n\n${text}`)
  }

  const button = 'flex h-13 items-center justify-center gap-2 rounded-full font-bold transition active:scale-[0.98]'

  return (
    <dialog
      ref={ref}
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-label={`${product.brand} ${product.name}`}
      className="mx-auto mt-auto mb-0 max-h-[92dvh] w-full max-w-full overflow-hidden rounded-t-3xl bg-white p-0 text-ink backdrop:bg-black/60 sm:m-auto sm:max-w-3xl sm:rounded-3xl"
    >
      <div className="relative max-h-[92dvh] overflow-y-auto sm:grid sm:grid-cols-2">
        <button
          onClick={onClose}
          aria-label="Закрити"
          className="absolute top-3 right-3 z-10 flex size-10 items-center justify-center rounded-full bg-white/90 text-2xl shadow"
        >
          ×
        </button>

        <div className="bg-soft">
          <img
            src={photo(product.image, 900)}
            alt={`${product.brand} ${product.name}`}
            className="max-h-[45dvh] w-full object-cover sm:h-full sm:max-h-none"
          />
        </div>

        <div className="space-y-4 p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
          <div>
            <StatusBadge status={product.status} />
            <p className="mt-3 text-xs font-bold tracking-widest text-muted uppercase">{product.brand}</p>
            <h2 className="text-xl font-extrabold">{product.name}</h2>
            <p className="mt-2 text-2xl font-black">
              {uah} <span className="text-base font-medium text-muted">{eur}</span>
            </p>
          </div>

          <p className="text-sm leading-relaxed">{product.description}</p>
          <p className="rounded-xl bg-soft p-3 text-xs leading-relaxed">
            {product.status === 'В наявності' ? config.delivery.inStock : config.delivery.preOrder}
          </p>

          <div>
            <p className="mb-2 text-sm font-bold">{size ? `Розмір: ${size}` : 'Оберіть розмір'}</p>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  aria-pressed={size === s}
                  onClick={() => {
                    setSize(s)
                    setNotice('')
                  }}
                  className={`h-11 min-w-12 rounded-xl border px-3 text-sm font-semibold ${
                    size === s ? 'border-ink bg-ink text-white' : 'border-line'
                  }`}
                >
                  {s === ONE_SIZE ? 'Універсальний' : s}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-2">
            <a
              href={`https://t.me/${config.telegramOrderUser}${text && `?text=${encodeURIComponent(text)}`}`}
              target="_blank"
              rel="noreferrer"
              onClick={order}
              className={`${button} bg-ink text-white`}
            >
              <TelegramIcon className="size-5" /> Замовити в Telegram
            </a>
            <a
              href={`https://ig.me/m/${config.instagramUser}`}
              target="_blank"
              rel="noreferrer"
              onClick={order}
              className={`${button} border-2 border-ink`}
            >
              <InstagramIcon className="size-5" /> Замовити в Instagram
            </a>
          </div>

          <p role="status" className="text-center text-sm font-semibold whitespace-pre-line select-text empty:hidden">
            {notice}
          </p>
          <p className="text-center text-[11px] text-muted">Фото ілюстративне. Актуальні фото надішле менеджер.</p>
        </div>
      </div>
    </dialog>
  )
}
