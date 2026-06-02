'use client'

import React, { createContext, useContext, useState, useCallback } from 'react'
import type { ProgramId } from '@/lib/data'

interface WalletContextType {
  selectedPrograms: Set<ProgramId>
  toggleProgram: (id: ProgramId) => void
  hasProgram: (id: ProgramId) => boolean
  clearAll: () => void
  selectAll: () => void
  count: number
}

const WalletContext = createContext<WalletContextType | null>(null)

export function WalletProvider({ children, allIds }: { children: React.ReactNode; allIds: ProgramId[] }) {
  const [selectedPrograms, setSelectedPrograms] = useState<Set<ProgramId>>(new Set())

  const toggleProgram = useCallback((id: ProgramId) => {
    setSelectedPrograms(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }, [])

  const hasProgram = useCallback((id: ProgramId) => selectedPrograms.has(id), [selectedPrograms])
  const clearAll = useCallback(() => setSelectedPrograms(new Set()), [])
  const selectAll = useCallback(() => setSelectedPrograms(new Set(allIds)), [allIds])

  return (
    <WalletContext.Provider value={{ selectedPrograms, toggleProgram, hasProgram, clearAll, selectAll, count: selectedPrograms.size }}>
      {children}
    </WalletContext.Provider>
  )
}

export function useWallet() {
  const ctx = useContext(WalletContext)
  if (!ctx) throw new Error('useWallet must be used within WalletProvider')
  return ctx
}
