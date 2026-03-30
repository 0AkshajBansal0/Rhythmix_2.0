'use client'

import { useState, useEffect } from 'react'
import { Wallet, ArrowUpRight, DollarSign, Clock, Disc3 } from 'lucide-react'

export default function EarningsPage() {
  const [holdings, setHoldings] = useState([])
  const [totalValue, setTotalValue] = useState(0)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/user/holdings')
      .then(r => r.json())
      .then(d => { setHoldings(d.holdings || []); setTotalValue(d.totalValue || 0) })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="px-4 xl:px-8 py-6 space-y-8 animate-fade-in">
      <h1 className="font-display text-2xl font-bold flex items-center gap-3"><Wallet className="w-7 h-7 text-accent-gold" /> Earnings & Wallet</h1>
      <div className="p-8 rounded-2xl bg-gradient-to-br from-accent-gold/10 via-surface-container-low to-accent-primary/10 border border-border-subtle relative overflow-hidden">
        <Disc3 className="absolute -right-6 -top-6 w-32 h-32 text-accent-gold/5 animate-spin-slow" />
        <div className="relative z-10">
          <p className="text-sm text-text-muted mb-1">Total Portfolio Value</p>
          <p className="font-display text-4xl font-bold text-gradient-gold">{totalValue.toFixed(4)} ETH</p>
          <div className="flex items-center gap-2 mt-2">
            <ArrowUpRight className="w-4 h-4 text-accent-secondary" /><span className="text-sm text-accent-secondary font-mono">+0.00%</span><span className="text-xs text-text-muted">vs last week</span>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Streaming Revenue', value: '0.000 ETH', icon: DollarSign },
          { label: 'NFT Royalties', value: '0.000 ETH', icon: Disc3 },
          { label: 'Pending', value: '0.000 ETH', icon: Clock },
        ].map(({ label, value, icon: Icon }) => (
          <div key={label} className="p-4 rounded-xl bg-surface-container-low border border-border-subtle">
            <Icon className="w-4 h-4 text-text-muted mb-2" />
            <p className="font-display font-bold text-lg">{value}</p>
            <p className="text-[10px] text-text-muted uppercase tracking-wider mt-1">{label}</p>
          </div>
        ))}
      </div>
      <section>
        <h2 className="font-display text-lg font-semibold mb-4">NFT Holdings</h2>
        <div className="rounded-2xl bg-surface-container-low border border-border-subtle overflow-hidden">
          {loading ? <div className="p-8 text-center text-text-muted">Loading...</div> : holdings.length > 0 ? (
            <table className="w-full">
              <thead><tr className="text-xs text-text-muted uppercase tracking-wider border-b border-border-subtle">
                <th className="text-left px-6 py-3">Track</th><th className="text-right px-4 py-3">Shares</th><th className="text-right px-6 py-3">Value</th>
              </tr></thead>
              <tbody>{holdings.map((h, i) => (
                <tr key={i} className="border-b border-border-subtle last:border-0 hover:bg-bg-elevated transition-colors">
                  <td className="px-6 py-3"><span className="text-sm font-medium">{h.song?.title || 'Unknown'}</span></td>
                  <td className="px-4 py-3 text-sm font-mono text-right">{h.shares}</td>
                  <td className="px-6 py-3 text-sm font-mono text-right text-accent-gold font-semibold">{h.totalValue?.toFixed(4)} ETH</td>
                </tr>
              ))}</tbody>
            </table>
          ) : (
            <div className="text-center py-16"><Wallet className="w-12 h-12 text-text-muted mx-auto mb-3" /><p className="text-text-muted">No holdings yet</p></div>
          )}
        </div>
      </section>
    </div>
  )
}
