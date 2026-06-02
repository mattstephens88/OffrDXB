'use client'

import { useState } from 'react'
import { useWallet } from './WalletContext'
import type { Venue } from '@/lib/data'
import { PROGRAMS } from '@/lib/data'
import clsx from 'clsx'

const PRICE_SYMBOLS = ['', '＄', '＄＄', '＄＄＄', '＄＄＄＄']

export default function VenueCard({ venue, highlightMode }: { venue: Venue; highlightMode: boolean }) {
  const { selectedPrograms } = useWallet()
  const [expanded, setExpanded] = useState(false)

  const myOffers = venue.offers.filter(o => selectedPrograms.has(o.programId))
  const hasMyOffers = myOffers.length > 0
  const displayOffers = highlightMode && selectedPrograms.size > 0 ? myOffers : venue.offers
  const isFiltered = highlightMode && selectedPrograms.size > 0 && !hasMyOffers

  return (
    <div className={clsx('venue-card rounded-2xl overflow-hidden bg-white border transition-all duration-300',
      isFiltered ? 'opacity-30 border-charcoal/5' : 'border-charcoal/[0.08] shadow-sm',
      hasMyOffers && selectedPrograms.size > 0 && 'ring-1 ring-teal/25')}>
      <div className={clsx('relative h-44 bg-gradient-to-br', venue.imageGradient)}>
        <div className="absolute top-3 left-3">
          <span className="tag-pill px-2 py-1 rounded-full bg-white/10 backdrop-blur-sm text-white/80 border border-white/10">{venue.subcategory || venue.category}</span>
        </div>
        {venue.featured && <div className="absolute top-3 right-3"><span className="tag-pill px-2 py-1 rounded-full bg-gold/90 text-charcoal">Featured</span></div>}
        {hasMyOffers && selectedPrograms.size > 0 && (
          <div className="absolute bottom-3 right-3">
            <span className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-teal text-white text-[11px] font-semibold">
              ✓ {myOffers.length} offer{myOffers.length > 1 ? 's' : ''} match
            </span>
          </div>
        )}
        <div className="absolute bottom-3 left-3">
          <span className={clsx('flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-full',
            venue.openNow ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'bg-white/10 text-white/50 border border-white/10')}>
            <span className={clsx('w-1.5 h-1.5 rounded-full', venue.openNow ? 'bg-emerald-400' : 'bg-white/30')} />
            {venue.openNow ? 'Open now' : 'Closed'}
          </span>
        </div>
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <div>
            <h3 className="font-display text-xl font-medium text-charcoal leading-tight">{venue.name}</h3>
            <div className="flex items-center gap-2 mt-1">
              <span className="flex items-center gap-1 text-[11px] text-charcoal/50">📍 {venue.area}</span>
              <span className="text-charcoal/20">·</span>
              <span className="text-[11px] text-charcoal/45">{PRICE_SYMBOLS[venue.priceRange]}</span>
            </div>
          </div>
          <div className="flex items-center gap-1 flex-shrink-0">
            <span className="text-gold text-xs">★</span>
            <span className="text-sm font-medium text-charcoal">{venue.rating}</span>
            <span className="text-[11px] text-charcoal/40">({venue.reviewCount.toLocaleString()})</span>
          </div>
        </div>
        <p className="text-xs text-charcoal/55 font-light leading-relaxed mb-3 line-clamp-2">{venue.description}</p>
        <div className="flex flex-wrap gap-1.5 mb-3">
          {venue.tags.slice(0, 3).map(tag => (
            <span key={tag} className="tag-pill px-2 py-0.5 rounded-full bg-charcoal/5 text-charcoal/50">{tag}</span>
          ))}
        </div>
        {displayOffers.length > 0 ? (
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-widest text-charcoal/28 mb-2">
              {highlightMode && myOffers.length > 0 ? 'Your offers' : 'Available offers'}
            </p>
            {(expanded ? displayOffers : displayOffers.slice(0, 2)).map((offer, i) => {
              const program = PROGRAMS.find(p => p.id === offer.programId)
              const isMyOffer = selectedPrograms.has(offer.programId)
              return (
                <div key={i} className={clsx('offer-badge flex items-start gap-2.5 px-3 py-2 rounded-xl mb-1.5',
                  isMyOffer && selectedPrograms.size > 0 ? 'ring-1 ring-teal/30' : '')}>
                  <span className="text-sm flex-shrink-0 mt-0.5">{program?.icon}</span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: program?.color }}>{program?.shortName}</span>
                      {isMyOffer && selectedPrograms.size > 0 && <span className="text-[9px] font-bold text-teal uppercase tracking-wider">· Yours</span>}
                    </div>
                    <p className="text-xs font-medium text-charcoal mt-0.5">{offer.description}</p>
                    {offer.detail && <p className="text-[11px] text-charcoal/45 font-light mt-0.5">{offer.detail}</p>}
                  </div>
                </div>
              )
            })}
            {displayOffers.length > 2 && (
              <button onClick={() => setExpanded(e => !e)} className="flex items-center gap-1 text-[11px] text-charcoal/40 hover:text-charcoal/70 transition-colors font-medium mt-1 ml-1">
                {expanded ? '▲ Show less' : `▼ ${displayOffers.length - 2} more offer${displayOffers.length - 2 > 1 ? 's' : ''}`}
              </button>
            )}
          </div>
        ) : (
          <div className="px-3 py-2.5 rounded-xl bg-charcoal/3 border border-charcoal/6">
            <p className="text-[11px] text-charcoal/35 font-light">
              {selectedPrograms.size > 0 ? 'No offers for your programs at this venue' : 'Select your programs to see matching offers'}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
