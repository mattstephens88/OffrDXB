'use client'

import { useWallet } from './WalletContext'

export default function Hero({ onOpenWallet }: { onOpenWallet: () => void }) {
  const { count } = useWallet()
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold mb-3">Dubai's Smartest Offers Guide</p>
      <h1 className="font-display text-4xl sm:text-5xl font-light text-charcoal leading-[1.1] mb-4">
        Your wallet.<br /><em className="font-light italic">Your offers.</em>
      </h1>
      <p className="text-sm sm:text-base text-charcoal/55 font-light max-w-md leading-relaxed mb-6">
        Stop searching for deals you can't use. Tell us which programs you have — Entertainer, Privilee, your bank card — and we'll show exactly what's waiting for you.
      </p>
      {count === 0 ? (
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
          <button onClick={onOpenWallet}
            className="flex items-center gap-2 px-5 py-2.5 bg-charcoal text-offwhite rounded-xl text-sm font-medium hover:bg-charcoal/90 transition-all active:scale-95 shadow-sm">
            <span>Select my programs</span><span className="text-gold">→</span>
          </button>
          <button onClick={onOpenWallet} className="text-sm text-charcoal/45 hover:text-charcoal/70 transition-colors font-light">or browse all venues</button>
        </div>
      ) : (
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-4 py-2 bg-teal/10 border border-teal/20 rounded-xl">
            <span className="w-2 h-2 rounded-full bg-teal" />
            <span className="text-sm font-medium text-teal">Showing offers for {count} program{count > 1 ? 's' : ''}</span>
          </div>
          <button onClick={onOpenWallet} className="text-sm text-charcoal/45 hover:text-charcoal/70 transition-colors font-light">Edit wallet</button>
        </div>
      )}
    </div>
  )
}
