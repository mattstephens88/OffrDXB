'use client'

import { useWallet } from './WalletContext'
import { PROGRAMS } from '@/lib/data'

export default function Header({ onOpenWallet }: { onOpenWallet: () => void }) {
  const { count, selectedPrograms } = useWallet()

  return (
    <header className="sticky top-0 z-40 bg-offwhite/95 backdrop-blur-md border-b border-charcoal/[0.07]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
        <div className="flex items-baseline gap-0.5">
          <span className="font-display text-2xl font-light tracking-tight text-charcoal">offr</span>
          <span className="font-display text-2xl font-semibold tracking-tight text-gold">DXB</span>
        </div>
        <button
          onClick={onOpenWallet}
          className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-charcoal text-offwhite hover:bg-charcoal/90 transition-all active:scale-95"
        >
          <span className="text-gold text-sm">◈</span>
          <span className="text-xs font-medium tracking-wide">
            {count === 0 ? 'My Wallet' : `${count} program${count === 1 ? '' : 's'}`}
          </span>
          {count > 0 && (
            <span className="w-4 h-4 rounded-full bg-teal text-offwhite text-[10px] font-bold flex items-center justify-center">
              {count}
            </span>
          )}
          <span className="text-offwhite/50 text-xs">▾</span>
        </button>
      </div>
      {count > 0 && (
        <div className="border-t border-charcoal/5 bg-charcoal/[0.02] px-4 sm:px-6 py-2">
          <div className="max-w-5xl mx-auto flex items-center gap-2 overflow-x-auto scrollbar-hide">
            <span className="text-[10px] font-semibold uppercase tracking-widest text-charcoal/35 whitespace-nowrap">Active</span>
            {PROGRAMS.filter(p => selectedPrograms.has(p.id)).map(p => (
              <span key={p.id} className="flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium whitespace-nowrap"
                style={{ background: `${p.color}18`, color: p.color, border: `1px solid ${p.color}30` }}>
                <span>{p.icon}</span><span>{p.shortName}</span>
              </span>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
