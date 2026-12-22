import { config } from '../config'
import { nameMain, nameScript, shopName } from '../lib/shop'
import { InstagramIcon, SearchIcon, TelegramIcon } from './Icons'

const social = 'flex size-11 items-center justify-center rounded-full border border-line transition hover:bg-ink hover:text-white'

export function Header({ query, onQuery }: { query: string; onQuery: (v: string) => void }) {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-4 gap-y-3 px-4 py-3">
        <a href="#" className="mr-auto min-w-0 flex-1 leading-none break-words" aria-label={shopName}>
          <span className="text-2xl font-black tracking-tight">{nameMain}</span>
          <span className="ml-1 font-script text-2xl lowercase">{nameScript}</span>
        </a>
        <div className="flex gap-2 sm:order-3">
          <a className={social} href={config.instagramUrl} target="_blank" rel="noreferrer" aria-label="Instagram">
            <InstagramIcon className="size-5" />
          </a>
          <a className={social} href={config.telegramUrl} target="_blank" rel="noreferrer" aria-label="Telegram">
            <TelegramIcon className="size-5" />
          </a>
        </div>
        <label className="relative w-full sm:w-72">
          <SearchIcon className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => onQuery(e.target.value)}
            placeholder="Пошук за назвою чи брендом"
            aria-label="Пошук за назвою чи брендом"
            // text-base: щоб iPhone не збільшував сторінку при фокусі
            className="h-11 w-full rounded-full bg-soft pr-4 pl-11 text-base outline-none focus:ring-2 focus:ring-ink"
          />
        </label>
      </div>
    </header>
  )
}
