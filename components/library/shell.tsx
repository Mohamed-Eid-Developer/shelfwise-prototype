'use client'

import { useState } from 'react'
import { Bell, BookOpen, ChevronDown, Command, LayoutDashboard, Library, Menu, Plus, Search, X } from 'lucide-react'
import type { ReactNode } from 'react'

export type PageKey = 'dashboard' | 'inventory' | 'books' | 'magazines' | 'add' | 'search' | 'architecture'

const pageLabels: Record<PageKey, string> = {
  dashboard: 'Overview', inventory: 'All library items', books: 'Books collection', magazines: 'Magazines', add: 'Add an item', search: 'Search library', architecture: 'System architecture',
}

const navGroups = [
  { label: 'Workspace', links: [{ key: 'dashboard', title: 'Overview', icon: LayoutDashboard }, { key: 'inventory', title: 'All items', icon: Library }] },
  { label: 'Collections', links: [{ key: 'books', title: 'Books', icon: BookOpen }, { key: 'magazines', title: 'Magazines', icon: Command }] },
  { label: 'Manage', links: [{ key: 'add', title: 'Add new item', icon: Plus }, { key: 'search', title: 'Search library', icon: Search }] },
] as const

export function AppShell({ page, onNavigate, onSearch, children }: { page: PageKey; onNavigate: (page: PageKey) => void; onSearch: (query: string) => void; children: ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const [query, setQuery] = useState('')

  const navigate = (next: PageKey) => { onNavigate(next); setMobileOpen(false) }

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileOpen ? 'sidebar-open' : ''}`}>
        <div className="brand-lockup">
          <div className="brand-mark"><BookOpen size={20} strokeWidth={1.7} /></div>
          <div><div className="brand-name">The Reading Room</div><div className="brand-caption">LIBRARY SYSTEM</div></div>
          <button className="icon-button sidebar-close" onClick={() => setMobileOpen(false)} aria-label="Close navigation"><X size={18} /></button>
        </div>
        <div className="sidebar-library"><span className="eyebrow">YOUR LIBRARY</span><span className="library-name">North Hall Library</span><span className="library-location">Alexandria · Est. 1984</span></div>
        <nav className="side-nav" aria-label="Main navigation">
          {navGroups.map((group) => <div className="nav-group" key={group.label}><div className="nav-label">{group.label}</div>{group.links.map(({ key, title, icon: Icon }) => <button key={key} className={`nav-link ${page === key ? 'active' : ''}`} onClick={() => navigate(key)} aria-current={page === key ? 'page' : undefined}><Icon size={17} strokeWidth={1.8} /><span>{title}</span>{key === 'add' && <span className="nav-hint">NEW</span>}</button>)}</div>)}
        </nav>
        <div className="sidebar-footer"><button className={`nav-link architecture-link ${page === 'architecture' ? 'active' : ''}`} onClick={() => navigate('architecture')}><span className="architecture-glyph">◫</span><span>About & architecture</span></button><div className="sidebar-version font-mono"><span className="online-dot" /> Prototype v1.0.0</div></div>
      </aside>
      {mobileOpen && <button className="mobile-scrim" aria-label="Close navigation" onClick={() => setMobileOpen(false)} />}
      <div className="workspace">
        <header className="topbar">
          <div className="topbar-left"><button className="icon-button mobile-menu" aria-label="Open navigation" onClick={() => setMobileOpen(true)}><Menu size={20} /></button><div className="breadcrumbs"><span>North Hall</span><span className="crumb-divider">/</span><strong>{pageLabels[page]}</strong></div></div>
          <div className="topbar-actions"><form className="global-search" onSubmit={(event) => { event.preventDefault(); onSearch(query) }}><Search size={16} /><input aria-label="Search titles" placeholder="Search the collection…" value={query} onChange={(event) => setQuery(event.target.value)} /><kbd>⌘ K</kbd></form><div className="notification-wrap"><button className={`icon-button notification-button ${notificationsOpen ? 'icon-active' : ''}`} aria-label="Notifications" onClick={() => setNotificationsOpen(!notificationsOpen)}><Bell size={18} /><span className="notification-dot" /></button>{notificationsOpen && <div className="notification-popover"><strong>All caught up</strong><span>Your collection has no new alerts.</span></div>}</div><div className="profile-divider" /><button className="profile-button" aria-label="Library account"><div className="avatar">NH</div><span className="profile-copy"><strong>North Hall</strong><small>Library team</small></span><ChevronDown size={14} className="profile-chevron" /></button></div>
        </header>
        <main className="main-content">{children}</main>
      </div>
    </div>
  )
}
