'use client'

import { useWallet } from './WalletContext'
import { VENUES } from '@/lib/data'

export default function StatsBar() {
  const { selectedPrograms, count } = useWallet()
  if (count === 0) return null
  const matchCount = VENUES.filter(v => v.offers.some(o => selectedPrograms.has(o.programId))).length
  const totalOffers = VENUES.reduce((sum, v) => sum + v.offers.filter(o => selectedPrograms.has(o.programId)).length, 0)
  return (
    <div className="mx-4 sm:mx-6 mb-4 max-w-5xl md:mx-auto">
      <div className="bg-charcoal rounded-2xl px-5 py-4 flex items-center gap-0">
        <div className="flex-1"><p className="font-display text-2xl font-light text-gold">{matchCount}</p><p className="text-[11px] text-offwhite/50 font-light">venues matched</p></div>
        <div className="w-px h-8 bg-offwhite/10 mx-5" />
        <div className="flex-1"><p className="font-display text-2xl font-light text-offwhite">{totalOffers}</p><p className="text-[11px] text-offwhite/50 font-light">total offers</p></div>
        <div className="w-px h-8 bg-offwhite/10 mx-5" />
        <div className="flex-1"><p className="font-display text-2xl font-light text-teal">{count}</p><p className="text-[11px] text-offwhite/50 font-light">programs active</p></div>
      </div>
    </div>
  )
}
