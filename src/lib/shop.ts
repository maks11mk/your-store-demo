import { config } from '../config'
import type { Product } from '../types'

export const shopName = `${config.nameMain} ${config.nameScript}`

const round = (n: number, step: number) => Math.round(n / step) * step
const fmt = new Intl.NumberFormat('uk-UA')

export function prices(p: Product) {
  const uah = p.priceUah ?? round((p.priceEur ?? 0) * config.eurRate, 10)
  const eur = p.priceEur ?? Math.round(uah / config.eurRate)
  return { uah: `${fmt.format(uah)} грн`, eur: `€${fmt.format(eur)}` }
}

export function photo(url: string, width: number) {
  // Параметри обрізки розуміє тільки Unsplash; власні фото віддаємо як є
  if (!url.includes('images.unsplash.com')) return url
  return `${url}?auto=format&fit=crop&q=75&w=${width}&h=${Math.round(width * 1.25)}`
}

export function orderText(p: Product, size: string) {
  const { uah, eur } = prices(p)
  return [
    `Вітаю! Хочу замовити в ${shopName}:`,
    `${p.brand} ${p.name}`,
    `Розмір: ${size}`,
    `Ціна: ${uah} (${eur})`,
    `Статус: ${p.status}`,
  ].join('\n')
}

export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    // Запасний варіант для http (тест з телефону по Wi-Fi) та старих браузерів.
    // textarea кладемо всередину відкритого <dialog>, інакше її не виділити.
    const area = document.createElement('textarea')
    area.value = text
    area.style.position = 'fixed'
    area.style.opacity = '0'
    ;(document.querySelector('dialog[open]') ?? document.body).append(area)
    area.select()
    const ok = document.execCommand('copy')
    area.remove()
    return ok
  }
}
