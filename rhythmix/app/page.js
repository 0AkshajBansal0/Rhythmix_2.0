import Link from 'next/link'
import { Disc3, Headphones, Music, Shield, Zap, ChevronRight, Globe, ExternalLink, Sparkles } from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-bg-base text-text-primary overflow-hidden">
      {/* Ambient Background */}
      <div className="fixed inset-0 gradient-radial-purple pointer-events-none" />

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between px-6 md:px-12 h-20">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl gradient-primary flex items-center justify-center">
            <Disc3 className="w-5 h-5 text-white" />
          </div>
          <span className="font-display font-bold text-xl tracking-tight">RHYTHMIX</span>
        </div>
        <nav className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-sm text-text-secondary hover:text-text-primary transition-colors">Features</a>
          <a href="#nft" className="text-sm text-text-secondary hover:text-text-primary transition-colors">NFT</a>
          <a href="#artists" className="text-sm text-text-secondary hover:text-text-primary transition-colors">Artists</a>
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/login"
            className="hidden sm:inline-flex h-10 px-5 items-center text-sm font-medium text-text-secondary
              hover:text-text-primary transition-colors">
            Sign In
          </Link>
          <Link href="/signup"
            className="h-10 px-6 rounded-xl gradient-primary text-white text-sm font-semibold
              inline-flex items-center hover:shadow-lg hover:shadow-accent-primary/30 transition-all">
            Get Started
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 px-6 md:px-12 pt-20 md:pt-32 pb-20 max-w-6xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent-primary/10 
          border border-accent-primary/20 mb-8">
          <Sparkles className="w-4 h-4 text-accent-primary" />
          <span className="text-xs font-mono text-accent-primary uppercase tracking-wider">
            The Digital Underground
          </span>
        </div>

        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[0.9] mb-6">
          <span className="text-gradient-primary">Own</span> the Sound.
          <br />
          <span className="text-gradient-gold">Shape</span> the Future.
        </h1>

        <p className="text-lg md:text-xl text-text-secondary max-w-2xl mx-auto mb-10 font-body leading-relaxed">
          Stream music, collect NFT shares from your favorite artists, and join the 
          decentralized music revolution. Your curator journey starts here.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <Link href="/signup"
            className="h-14 px-10 rounded-2xl gradient-primary text-white text-base font-semibold
              inline-flex items-center gap-2 hover:shadow-xl hover:shadow-accent-primary/30 
              transition-all active:scale-[0.98]">
            Enter the Underground
            <ChevronRight className="w-5 h-5" />
          </Link>
          <Link href="/marketplace"
            className="h-14 px-10 rounded-2xl border border-border-strong text-text-primary text-base
              font-medium inline-flex items-center gap-2 hover:bg-bg-elevated transition-all">
            <Disc3 className="w-5 h-5 text-accent-gold" />
            Explore NFTs
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto">
          {[
            { value: '50K+', label: 'Tracks' },
            { value: '12K+', label: 'Artists' },
            { value: '2.5M', label: 'Streams' },
          ].map(({ value, label }) => (
            <div key={label} className="text-center">
              <p className="text-2xl md:text-3xl font-display font-bold text-gradient-primary">{value}</p>
              <p className="text-xs text-text-muted uppercase tracking-wider mt-1">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative z-10 px-6 md:px-12 py-24 bg-surface-container-lowest/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
              Built for <span className="text-accent-secondary">Curators</span>
            </h2>
            <p className="text-text-secondary max-w-lg mx-auto">
              Everything you need to discover, collect, and own music in the new era.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Headphones, title: 'Stream', desc: 'High-fidelity streaming with zero ads. Discover underground gems.', color: 'text-accent-primary', bg: 'bg-accent-primary/10' },
              { icon: Disc3, title: 'Own NFTs', desc: 'Buy fractional shares of songs. Own music like never before.', color: 'text-accent-gold', bg: 'bg-accent-gold/10' },
              { icon: Music, title: 'Create', desc: 'Artists: upload, mint, and track your music analytics.', color: 'text-accent-secondary', bg: 'bg-accent-secondary/10' },
              { icon: Shield, title: 'Secure', desc: 'Blockchain-backed ownership. Your collection, your rules.', color: 'text-error', bg: 'bg-error/10' },
            ].map(({ icon: Icon, title, desc, color, bg }) => (
              <div key={title} className="p-6 rounded-2xl bg-surface-container-low border border-border-subtle
                hover:border-border-strong transition-all duration-300 card-hover">
                <div className={`w-12 h-12 ${bg} rounded-xl flex items-center justify-center mb-4`}>
                  <Icon className={`w-6 h-6 ${color}`} />
                </div>
                <h3 className="font-display font-semibold text-lg mb-2">{title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NFT Section */}
      <section id="nft" className="relative z-10 px-6 md:px-12 py-24">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="flex-1 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-accent-gold/10 border border-accent-gold/20">
                <Zap className="w-3 h-3 text-accent-gold" />
                <span className="text-xs font-mono text-accent-gold uppercase">Fractional Ownership</span>
              </div>
              <h2 className="font-display text-3xl md:text-5xl font-bold leading-tight">
                Invest in Music.
                <br />
                <span className="text-gradient-gold">Earn Royalties.</span>
              </h2>
              <p className="text-text-secondary text-lg leading-relaxed max-w-md">
                Buy fractional NFT shares of trending tracks. As streams grow, so does your return.
                The future of music ownership is decentralized.
              </p>
              <Link href="/marketplace"
                className="inline-flex items-center gap-2 h-12 px-8 rounded-xl gradient-gold 
                  text-bg-base font-semibold transition-all hover:shadow-lg hover:shadow-accent-gold/25">
                Browse Marketplace
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="flex-1 flex justify-center">
              <div className="relative w-72 h-72 md:w-80 md:h-80">
                <div className="absolute inset-0 rounded-3xl gradient-primary opacity-20 blur-3xl animate-pulse-glow" />
                <div className="relative w-full h-full rounded-3xl bg-surface-container-low border border-border-subtle
                  flex items-center justify-center overflow-hidden">
                  <Disc3 className="w-32 h-32 text-accent-primary/30 animate-spin-slow" />
                  <div className="absolute bottom-4 left-4 right-4 p-3 rounded-xl glass">
                    <p className="text-xs font-mono text-accent-gold">NEON VOID #04</p>
                    <p className="text-sm font-display font-semibold mt-1">0.08 ETH/share</p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-[10px] text-text-muted">42/100 remaining</span>
                      <span className="text-[10px] text-accent-secondary">+24%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-border-subtle px-6 md:px-12 py-12">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
              <Disc3 className="w-4 h-4 text-white" />
            </div>
            <div>
              <span className="font-display font-bold">RHYTHMIX</span>
              <p className="text-[10px] font-mono text-text-muted uppercase tracking-wider">
                Neon Curator Series 0.1
              </p>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="text-text-muted hover:text-text-primary transition-colors">
              <Globe className="w-5 h-5" />
            </a>
            <a href="#" className="text-text-muted hover:text-text-primary transition-colors">
              <ExternalLink className="w-5 h-5" />
            </a>
          </div>
          <p className="text-xs text-text-muted">© 2024 Rhythmix Digital Underground</p>
        </div>
      </footer>
    </div>
  )
}
