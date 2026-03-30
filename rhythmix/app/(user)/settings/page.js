'use client'

import { useState } from 'react'
import { Settings as SettingsIcon, User, Shield, Bell, Palette, LogOut, Save, ChevronRight } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import Button from '@/components/ui/Button'

export default function SettingsPage() {
  const { user, logout, updateUser } = useAuth()
  const [name, setName] = useState(user?.name || '')
  const [bio, setBio] = useState(user?.bio || '')
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  const handleSave = async () => {
    setSaving(true)
    try {
      const res = await fetch('/api/user/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, bio }),
      })
      if (res.ok) {
        const data = await res.json()
        updateUser(data.user)
        setSaved(true)
        setTimeout(() => setSaved(false), 2000)
      }
    } catch {}
    finally { setSaving(false) }
  }

  return (
    <div className="px-4 xl:px-8 py-6 max-w-3xl space-y-8 animate-fade-in">
      <h1 className="font-display text-2xl font-bold flex items-center gap-3">
        <SettingsIcon className="w-7 h-7 text-accent-primary" />
        Settings
      </h1>

      {/* Profile Section */}
      <section className="p-6 rounded-2xl bg-surface-container-low border border-border-subtle space-y-6">
        <h2 className="font-display font-semibold flex items-center gap-2">
          <User className="w-5 h-5 text-text-muted" /> Profile
        </h2>

        <div className="flex items-center gap-4">
          <div className="w-20 h-20 rounded-2xl overflow-hidden border-2 border-border-subtle flex-shrink-0">
            {user?.avatar ? (
              <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full gradient-primary flex items-center justify-center">
                <span className="text-2xl font-display font-bold text-white">
                  {user?.name?.charAt(0) || '?'}
                </span>
              </div>
            )}
          </div>
          <div>
            <p className="font-medium">{user?.name}</p>
            <p className="text-sm text-text-muted">{user?.email}</p>
            <span className="inline-flex items-center gap-1 mt-1 px-2 py-0.5 rounded-md bg-accent-primary/10 text-xs text-accent-primary font-mono uppercase">
              {user?.role}
            </span>
          </div>
        </div>

        <div className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-text-secondary">Display Name</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)}
              className="w-full h-11 px-4 rounded-xl bg-surface-container-lowest text-sm
                border border-border-subtle focus:outline-none focus:border-accent-primary/40 transition-all" />
          </div>
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-text-secondary">Bio</label>
            <textarea value={bio} onChange={(e) => setBio(e.target.value)} rows={3}
              className="w-full px-4 py-3 rounded-xl bg-surface-container-lowest text-sm
                border border-border-subtle focus:outline-none focus:border-accent-primary/40 
                transition-all resize-none" />
          </div>
        </div>

        <Button onClick={handleSave} loading={saving} icon={saved ? undefined : Save}
          variant={saved ? 'secondary' : 'primary'}>
          {saved ? '✓ Saved' : 'Save Changes'}
        </Button>
      </section>

      {/* Other Settings */}
      <section className="rounded-2xl bg-surface-container-low border border-border-subtle overflow-hidden">
        {[
          { icon: Shield, label: 'Security & Privacy', sub: 'Password, 2FA, sessions' },
          { icon: Bell, label: 'Notifications', sub: 'Email, push, in-app alerts' },
          { icon: Palette, label: 'Appearance', sub: 'Theme, language, display' },
        ].map(({ icon: Icon, label, sub }, i) => (
          <button key={label}
            className={`w-full flex items-center gap-4 px-6 py-4 text-left hover:bg-bg-elevated transition-all ${
              i < 2 ? 'border-b border-border-subtle' : ''
            }`}>
            <Icon className="w-5 h-5 text-text-muted flex-shrink-0" />
            <div className="flex-1">
              <p className="text-sm font-medium">{label}</p>
              <p className="text-xs text-text-muted">{sub}</p>
            </div>
            <ChevronRight className="w-4 h-4 text-text-muted" />
          </button>
        ))}
      </section>

      {/* Danger Zone */}
      <section className="p-6 rounded-2xl border border-error/20 space-y-4">
        <h2 className="font-display font-semibold text-error">Danger Zone</h2>
        <Button variant="danger" icon={LogOut} onClick={logout}>Sign Out</Button>
      </section>
    </div>
  )
}
