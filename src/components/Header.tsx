// Header navigasi satu baris dengan tiga zona: nama layanan, tautan bagian, dan tombol aksi.

import { APP_NAME } from '../config.ts';

interface HeaderProps {
  onJumpToOrder: () => void;
}

export function Header({ onJumpToOrder }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-neutral-200 bg-white">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-4 sm:gap-8 sm:px-6">
        <a
          href="#kalkulator"
          className="min-w-0 truncate text-base font-semibold tracking-tight text-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 sm:text-lg whitespace-nowrap shrink-0"
        >
          {APP_NAME}
        </a>

        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-neutral-600"
        >
          <a
            href="#kalkulator"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 ease-out hover:text-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 motion-reduce:transition-none"
          >
            Kalkulator
          </a>
          <a
            href="#riwayat"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 ease-out hover:text-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 motion-reduce:transition-none"
          >
            Riwayat
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onJumpToOrder}
            className="min-h-[44px] rounded-xl border border-neutral-200 bg-white px-4 py-2 text-sm font-medium text-neutral-900 transition-colors duration-150 ease-out hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 whitespace-nowrap shrink-0 motion-reduce:transition-none"
          >
            Isi Pesanan
          </button>
        </div>
      </div>
    </header>
  );
}
