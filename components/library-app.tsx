'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import { Check, X } from 'lucide-react'
import { initialItems, type LibraryItem, type MagazineItem } from '@/lib/library-data'
import type { DraftType } from './library/item-editor'
import { AppShell, type PageKey } from './library/shell'
import { DashboardView } from './library/dashboard-view'
import { InventoryView } from './library/inventory-view'
import { MagazinesView } from './library/magazines-view'
import { SearchView } from './library/search-view'
import { ItemEditor } from './library/item-editor'
import { ItemDialog } from './library/item-dialog'
import { ArchitectureView } from './library/architecture-view'

type Notice = { title: string; message: string }

export function LibraryApp() {
  const [items, setItems] = useState<LibraryItem[]>(initialItems)
  const [hydrated, setHydrated] = useState(false)
  const [page, setPage] = useState<PageKey>('dashboard')
  const [searchQuery, setSearchQuery] = useState('')
  const [addType, setAddType] = useState<DraftType | undefined>()
  const [selectedItem, setSelectedItem] = useState<LibraryItem | null>(null)
  const [editingItem, setEditingItem] = useState<LibraryItem | null>(null)
  const [notice, setNotice] = useState<Notice | null>(null)

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem('reading-room-library-v1')
      if (saved) {
        const parsed: unknown = JSON.parse(saved)
        if (Array.isArray(parsed) && parsed.every(isLibraryItem)) setItems(parsed)
      }
    } catch {
      window.localStorage.removeItem('reading-room-library-v1')
    } finally {
      setHydrated(true)
    }
  }, [])

  useEffect(() => {
    if (hydrated) window.localStorage.setItem('reading-room-library-v1', JSON.stringify(items))
  }, [items, hydrated])

  useEffect(() => {
    if (!notice) return
    const timeout = window.setTimeout(() => setNotice(null), 3600)
    return () => window.clearTimeout(timeout)
  }, [notice])

  const navigate = (next: PageKey, type?: DraftType) => {
    if (next === 'add') setAddType(type)
    if (next === 'search' && type === undefined) setSearchQuery('')
    setPage(next)
  }
  const startSearch = (query: string) => { setSearchQuery(query); setPage('search') }
  const openItem = useCallback((item: LibraryItem) => setSelectedItem(item), [])
  const updateItem = (nextItem: LibraryItem) => {
    setItems((current) => current.map((item) => item.id === nextItem.id ? nextItem : item))
    setSelectedItem(null)
    setEditingItem(null)
    setNotice({ title: 'Record updated', message: `${nextItem.title} has been updated in the collection.` })
  }
  const toggleAvailability = (currentItem: LibraryItem) => {
    const nextItem = { ...currentItem, availability: currentItem.availability === 'available' ? 'unavailable' as const : 'available' as const }
    updateItem(nextItem)
  }
  const saveItem = (item: LibraryItem) => {
    if (editingItem) updateItem(item)
    else {
      setItems((current) => [item, ...current])
      setPage('inventory')
      setNotice({ title: 'Added to the collection', message: `${item.title} is now part of the library.` })
    }
  }
  const saveMagazinePricing = (id: string, price: number, discount: number) => {
    const current = items.find((item) => item.id === id)
    if (!current || current.type !== 'magazine') return
    updateItem({ ...current, price, discount })
  }
  const magazines = useMemo(() => items.filter((item): item is MagazineItem => item.type === 'magazine'), [items])

  return <AppShell page={page} onNavigate={navigate} onSearch={startSearch}>
    {page === 'dashboard' && <DashboardView items={items} onNavigate={navigate} onOpen={openItem} />}
    {page === 'inventory' && <InventoryView items={items} onOpen={openItem} onAdd={(type) => navigate('add', type)} />}
    {page === 'books' && <InventoryView key="books" items={items.filter((item) => item.type === 'book')} initialType="book" onOpen={openItem} onAdd={(type) => navigate('add', type)} />}
    {page === 'magazines' && <MagazinesView items={magazines} onOpen={openItem} onAdd={() => navigate('add', 'magazine')} onSave={saveMagazinePricing} />}
    {page === 'add' && <ItemEditor key={`new-${addType ?? 'book'}`} initialType={addType} existingIds={items.map((item) => item.id)} onCancel={() => setPage('dashboard')} onSave={saveItem} />}
    {page === 'search' && <SearchView key={`search-${searchQuery}`} items={items} initialQuery={searchQuery} onOpen={openItem} />}
    {page === 'architecture' && <ArchitectureView />}
    <ItemDialog item={selectedItem} onClose={() => setSelectedItem(null)} onEdit={(item) => { setSelectedItem(null); setEditingItem(item) }} onToggleAvailability={toggleAvailability} />
    {editingItem && <div className="dialog-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setEditingItem(null) }}><div className="edit-dialog" role="dialog" aria-modal="true" aria-label={`Edit ${editingItem.title}`}><button className="dialog-close icon-button" onClick={() => setEditingItem(null)} aria-label="Close editor"><X size={18} /></button><ItemEditor initial={editingItem} existingIds={items.map((item) => item.id)} onCancel={() => setEditingItem(null)} onSave={updateItem} /></div></div>}
    {notice && <div className="toast-notice" role="status"><span className="toast-check"><Check size={15} /></span><span><strong>{notice.title}</strong><small>{notice.message}</small></span><button className="toast-close" onClick={() => setNotice(null)} aria-label="Dismiss notification"><X size={15} /></button></div>}
  </AppShell>
}

function isLibraryItem(item: unknown): item is LibraryItem {
  if (!item || typeof item !== 'object') return false
  const value = item as Record<string, unknown>
  if (typeof value.id !== 'string' || typeof value.title !== 'string' || typeof value.price !== 'number' || !Number.isFinite(value.price)) return false
  if (value.availability !== 'available' && value.availability !== 'unavailable') return false
  if (value.type === 'book') return typeof value.author === 'string' && Number.isInteger(value.pages) && typeof value.language === 'string'
  if (value.type === 'magazine') return typeof value.discount === 'number' && value.discount >= 0 && value.discount <= 100
  return false
}
