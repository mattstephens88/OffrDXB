'use client'

import { useState, useMemo } from 'react'
import { useWallet } from '@/components/WalletContext'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import WalletDrawer from '@/components/WalletDrawer'
import CategoryFilter from '@/components/CategoryFilter'
import SearchBar from '@/components/SearchBar'
import StatsBar from '@/components/StatsBar'
import VenueCard from '@/components/VenueCard'
import Footer from '@/components/Footer'
import { VENUES, type Category } from '@/lib/data'
import clsx from 'clsx'

export default function HomeClient() {
  const { selectedPrograms, count } = useWallet()
  const [walletOpen, setWalletOpen] = useState(false)
  const [activeCategory, setActiveCategory] = useState<'all' | Category>('all')
  const [search, setSearch] = useState('')
  const [highlightMode, setHighlightMode] = useState(false)

  const filteredVenues = useMemo(() => {
    let venues = VENUES
    if (activeCategory !== 'all') venues = venues.filter(v => v.category === activeCategory)
    if (search.trim()) {
      const q = search.toLowerCase()
      venues = venues.filter(v =>
        v.name.toLowerCase().includes(q) || v.area.toLowerCase().includes(q) ||
        v.description.toLowerCase().includes(q) || v.tags.some(t => t.toLowerCase().includes(q)) ||
        (v.subcategory?.toLowerCase().includes(q))
      )
    }
    if (count > 0) {
      return [...venues].sort((a, b) => {
        const am = a.offers.filter(o => selectedPrograms.has(o.programId)).length
        const bm = b.offers.filter(o => selectedPrograms.has(o.programId)).length
        if (bm !== am) return bm - am
        if (a.featured && !b.featured) return -1
        if (!a.featured && b.featured) return 1
        return b.rating - a.rating
      })
    }
    return [...venues].sort((a, b) => {
      if (a.featured && !b.featured) return -1
      if (!a.featured && b.featured) return 1
      return b.rating - a.rating
    })
  }, [activeCategory, search, selectedPrograms, count])

  const displayVenues = useMemo(() => {
    if (highlightMode && count > 0) return filteredVenues.filter(v => v.offers.some(o => selectedPrograms.has(o.programId)))
    return filteredVenues
  }, [filteredVenues, highlightMode, count, selectedPrograms])

  const matchedCount = useMemo(() =>
    filteredVenues.filter(v => v.offers.some(o => selectedPrograms.has(o.programId))).length,
    [filteredVenues, selectedPrograms])

  return (
    <>
      <Header onOpenWallet={() => setWalletOpen(true)} />
      <main>
        <Hero onOpenWallet={() => setWalletOpen(true)} />
        <StatsBar />
        <div className="px-4 sm:px-6 max-w-5xl mx-auto space-y-3 mb-6">
          <SearchBar value={search} onChange={setSearch} />
          <div className="flex items-center justify-between gap-3">
            <div className="flex-1 min-w-0">
              <CategoryFilter active={activeCategory} onChange={setActiveCategory} />
            </div>
            {count > 0 && (
              <button onClick={() => setHighlightMode(h => !h)}
                className={clsx('flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-medium transition-all duration-200 flex-shrink-0',
                  highlightMode ? 'bg-teal text-white border-teal' : 'bg-white text-charcoal/60 border-charcoal/10 hover:border-charcoal/25')}>
                ⊟ {highlightMode ? 'My offers only' : 'Show all'}
              </button>
            )}
          </div>
        </div>
        <div className="px-4 sm:px-6 max-w-5xl mx-auto mb-4 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-charcoal">
              {highlightMode && count > 0 ? `${displayVenues.length} venue${displayVenues.length !== 1 ? 's' : ''} with your offers` : `${displayVenues.length} venue${displayVenues.length !== 1 ? 's' : ''}`}
            </p>
            {count > 0 && !highlightMode && matchedCount > 0 && (
              <p className="text-xs text-teal font-light mt-0.5">{matchedCount} match your programs — shown first</p>
            )}
          </div>
          {count > 0 && !highlightMode && matchedCount > 0 && (
            <button onClick={() => setHighlightMode(true)} className="text-xs text-charcoal/40 hover:text-teal transition-colors font-medium underline underline-offset-2">
              Show my matches only
            </button>
          )}
        </div>
        <div className="px-4 sm:px-6 max-w-5xl mx-auto">
          {displayVenues.length === 0 ? (
            <div className="py-20 text-center">
              <p className="font-display text-4xl text-charcoal/10 mb-3">✦</p>
              <p className="font-display text-xl text-charcoal/35 font-light mb-2">No venues found</p>
              <p className="text-sm text-charcoal/25 font-light">{search ? 'Try a different search term' : 'Try changing the category or your wallet programs'}</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pb-4">
              {displayVenues.map((venue, i) => (
                <div key={venue.id} className="animate-fade-up opacity-0"
                  style={{ animationDelay: `${Math.min(i * 60, 400)}ms`, animationFillMode: 'forwards' }}>
                  <VenueCard venue={venue} highlightMode={highlightMode || count > 0} />
                </div>
              ))}
            </div>
          )}
        </div>
        {count === 0 && (
          <div className="px-4 sm:px-6 max-w-5xl mx-auto mt-8 mb-4">
            <div onClick={() => setWalletOpen(true)} className="rounded-2xl p-5 border border-gold/20 cursor-pointer hover:border-gold/40 transition-all"
              style={{ background: 'linear-gradient(135deg, rgba(214,179,106,0.06), rgba(214,179,106,0.02))' }}>
              <div className="flex items-center gap-4">
                <div className="text-3xl">💳</div>
                <div>
                  <p className="font-display text-lg font-medium text-charcoal">See only what's for you</p>
                  <p className="text-sm text-charcoal/50 font-light mt-0.5">Add your Entertainer, Privilee, bank cards and more to filter offers to your wallet.</p>
                </div>
                <div className="ml-auto flex-shrink-0 text-gold text-lg">→</div>
              </div>
            </div>
          </div>
        )}
      </main>
      <Footer />
      <WalletDrawer isOpen={walletOpen} onClose={() => setWalletOpen(false)} />
    </>
  )
}
