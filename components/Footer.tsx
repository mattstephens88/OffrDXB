export default function Footer() {
  return (
    <footer className="mt-16 border-t border-charcoal/[0.08] bg-white/40 py-8 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-baseline gap-0.5 mb-1">
            <span className="font-display text-xl font-light text-charcoal">offr</span>
            <span className="font-display text-xl font-semibold text-gold">DXB</span>
          </div>
          <p className="text-xs text-charcoal/40 font-light">Dubai's smartest offers guide. Your wallet, your deals.</p>
        </div>
        <div className="text-right">
          <p className="text-[11px] text-charcoal/30 font-light">Offers shown are indicative. Always verify with the venue.</p>
          <p className="text-[11px] text-charcoal/25 font-light mt-1">© 2025 offrDXB</p>
        </div>
      </div>
    </footer>
  )
}
