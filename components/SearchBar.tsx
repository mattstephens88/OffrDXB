'use client'

export default function SearchBar({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div className="relative">
      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-charcoal/30 pointer-events-none text-sm">⌕</span>
      <input type="text" placeholder="Search venues, areas, cuisine..." value={value} onChange={e => onChange(e.target.value)}
        className="w-full pl-10 pr-10 py-2.5 bg-white border border-charcoal/10 rounded-xl text-sm text-charcoal placeholder:text-charcoal/35 font-light focus:outline-none focus:border-gold/50 focus:ring-2 focus:ring-gold/10 transition-all" />
      {value && (
        <button onClick={() => onChange('')} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-charcoal/30 hover:text-charcoal/60 transition-colors text-sm">✕</button>
      )}
    </div>
  )
}
