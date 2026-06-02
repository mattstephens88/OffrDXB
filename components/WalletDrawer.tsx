'use client'

import { useEffect } from 'react'
import { useWallet } from './WalletContext'
import { PROGRAMS, PROGRAM_TYPES, type Program } from '@/lib/data'
import clsx from 'clsx'

export default function WalletDrawer({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { toggleProgram, hasProgram, count, clearAll, selectAll } = useWallet()

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    if (isOpen) { document.addEventListener('keydown', handleKey); document.body.style.overflow = 'hidden' }
    return () => { document.removeEventListener('keydown', handleKey); document.body.style.overflow = '' }
  }, [isOpen, onClose])

  return (
    <>
      <div className={clsx('fixed inset-0 z-50 bg-charcoal/50 backdrop-blur-sm transition-opacity duration-300',
        isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none')}
        onClick={onClose} />
      <div className={clsx('fixed right-0 top-0 bottom-0 z-50 w-full sm:w-[420px] bg-offwhite shadow-2xl flex flex-col',
        'transition-transform duration-[380ms]', isOpen ? 'translate-x-0' : 'translate-x-full')}
        style={{ transitionTimingFunction: 'cubic-bezier(0.34,1.56,0.64,1)' }}>
        <div className="flex items-center justify-between px-6 py-5 border-b border-charcoal/[0.08]">
          <div>
            <h2 className="font-display text-2xl font-light text-charcoal">My Wallet</h2>
            <p className="text-xs text-charcoal/50 mt-0.5 font-light">Select the programs you have access to</p>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-full flex items-center justify-center bg-charcoal/5 hover:bg-charcoal/10 transition-colors text-charcoal/60 text-sm">✕</button>
        </div>
        <div className="flex items-center gap-2 px-6 py-3 border-b border-charcoal/5">
          <button onClick={clearAll} className="text-xs text-charcoal/50 hover:text-charcoal/80 transition-colors font-medium">Clear all</button>
          <span className="text-charcoal/20 text-xs">·</span>
          <button onClick={selectAll} className="text-xs text-teal hover:text-teal/80 transition-colors font-medium">Select all</button>
          {count > 0 && <><span className="text-charcoal/20 text-xs">·</span><span className="text-xs text-charcoal/40">{count} selected</span></>}
        </div>
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-5">
          {PROGRAM_TYPES.map(({ type, label }) => {
            const progs = PROGRAMS.filter(p => p.type === type)
            if (!progs.length) return null
            return (
              <div key={type}>
                <p className="text-[10px] font-semibold uppercase tracking-widest text-charcoal/30 mb-2.5">{label}</p>
                <div className="space-y-2">
                  {progs.map(program => (
                    <ProgramToggle key={program.id} program={program} selected={hasProgram(program.id)} onToggle={() => toggleProgram(program.id)} />
                  ))}
                </div>
              </div>
            )
          })}
        </div>
        <div className="px-6 py-5 border-t border-charcoal/[0.08]">
          <button onClick={onClose}
            className="w-full py-3 bg-charcoal text-offwhite rounded-xl text-sm font-medium hover:bg-charcoal/90 transition-colors tracking-wide">
            {count === 0 ? 'Browse All Venues' : `Show Offers for ${count} Program${count === 1 ? '' : 's'}`}
          </button>
          {count === 0 && <p className="text-center text-[11px] text-charcoal/40 mt-2 font-light">Or select programs above to filter offers</p>}
        </div>
      </div>
    </>
  )
}

function ProgramToggle({ program, selected, onToggle }: { program: Program; selected: boolean; onToggle: () => void }) {
  return (
    <button onClick={onToggle}
      className={clsx('w-full flex items-center gap-3 p-3 rounded-xl border transition-all duration-200 text-left active:scale-[0.98]',
        selected ? 'border-teal/30 bg-teal/5' : 'border-charcoal/[0.08] bg-white/60 hover:border-charcoal/15 hover:bg-white')}>
      <span className="text-xl w-8 text-center flex-shrink-0">{program.icon}</span>
      <div className="flex-1 min-w-0">
        <p className={clsx('text-sm font-medium truncate', selected ? 'text-charcoal' : 'text-charcoal/80')}>{program.name}</p>
        <p className="text-[11px] text-charcoal/40 font-light mt-0.5 truncate">{program.description}</p>
      </div>
      <div className={clsx('w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-200',
        selected ? 'bg-teal' : 'border-2 border-charcoal/20')}>
        {selected && <span className="text-white text-[10px] font-bold">✓</span>}
      </div>
    </button>
  )
}
