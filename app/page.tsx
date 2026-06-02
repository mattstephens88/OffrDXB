import { WalletProvider } from '@/components/WalletContext'
import { PROGRAMS } from '@/lib/data'
import HomeClient from './HomeClient'

export default function Home() {
  return (
    <WalletProvider allIds={PROGRAMS.map(p => p.id)}>
      <HomeClient />
    </WalletProvider>
  )
}
