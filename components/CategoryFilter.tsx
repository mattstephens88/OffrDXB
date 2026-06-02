'use client'

import { CATEGORIES } from '@/lib/data'
import type { Category } from '@/lib/data'
import clsx from 'clsx'

export default function CategoryFilter({ active, onChange }: { active: 'all' | Category; onChange: (cat: 'all' | Category) => void }) {
  return (
    <div className="flex gap-2 overflow-x-auto scrollbar-hide py-1">
      {CATEGORIES.map(cat => (
        <button key={cat.id} onClick={() => onChange(cat.id as 'all' | Category)}
          className={clsx('flex items-center gap-1.5 px-3.5 py-2 rounded-full whitespace-nowrap text-sm transition-all duration-200 flex-shrink-0 border',
            active === cat.id ? 'bg-charcoal text-offwhite border-charcoal shadow-sm' : 'bg-white text-charcoal/60 border-charcoal/10 hover:border-charcoal/25 hover:text-charcoal/80')}>
          <span className="text-base leading-none">{cat.emoji}</span>
          <span className="font-medium tracking-tight">{cat.label}</span>
        </button>
      ))}
    </div>
  )
}
