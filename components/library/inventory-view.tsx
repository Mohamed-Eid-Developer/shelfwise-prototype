'use client'

import { useMemo, useState } from 'react'
import { Check, LayoutGrid, List, Plus, Search, SlidersHorizontal, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { LibraryItem } from '@/lib/library-data'
import { CollectionCard, EmptyCollection, PageHeading } from './collection-ui'
import type { PageKey } from './shell'

type CategoryFilter = 'all' | 'book' | 'magazine'
type AvailabilityFilter = 'all' | 'available' | 'unavailable'

export function InventoryView({ items, initialType = 'all', onOpen, onAdd }: { items: LibraryItem[]; initialType?: CategoryFilter; onOpen: (item: LibraryItem) => void; onAdd: (type?: 'book' | 'magazine') => void }) {
  const [query, setQuery] = useState('')
  const [type, setType] = useState<CategoryFilter>(initialType)
  const [availability, setAvailability] = useState<AvailabilityFilter>('all')
  const [sort, setSort] = useState('recent')
  const [view, setView] = useState<'grid' | 'list'>('grid')
  const visibleItems = useMemo(() => {
    const filtered = items.filter((item) => item.title.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()) && (type === 'all' || item.type === type) && (availability === 'all' || item.availability === availability))
    return filtered.sort((a, b) => sort === 'title' ? a.title.localeCompare(b.title) : sort === 'price-low' ? a.price - b.price : sort === 'price-high' ? b.price - a.price : b.addedAt - a.addedAt)
  }, [items, query, type, availability, sort])
  const clear = () => { setQuery(''); setAvailability('all'); setType(initialType); setSort('recent') }
  return <div className="page-wrap"><PageHeading eyebrow="THE CATALOG · INVENTORY" title={initialType === 'book' ? 'Books, thoughtfully chosen.' : initialType === 'magazine' ? 'The latest periodicals.' : 'The whole collection.'} description={initialType === 'book' ? 'Programming and educational volumes, each with a story to tell.' : initialType === 'magazine' ? 'Current ideas, gathered issue by issue.' : 'Every volume and periodical, in one considered catalog.'} action={<Button className="button button-primary" onClick={() => onAdd(initialType === 'all' ? undefined : initialType)}><Plus data-icon="inline-start" /> Add item</Button>} />
    <section className="inventory-toolbar"><div className="inventory-search"><Search size={16} /><input aria-label="Filter by title" placeholder="Find a title in the catalog…" value={query} onChange={(event) => setQuery(event.target.value)} />{query && <button aria-label="Clear search" className="search-clear" onClick={() => setQuery('')}><X size={14} /></button>}</div><div className="toolbar-filters"><label className="filter-control"><SlidersHorizontal size={14} /><span className="sr-only">Filter by type</span><select aria-label="Filter by item type" value={type} onChange={(event) => setType(event.target.value as CategoryFilter)}><option value="all">All types</option><option value="book">Books</option><option value="magazine">Magazines</option></select></label><label className="filter-control"><span className="sr-only">Filter by availability</span><select aria-label="Filter by availability" value={availability} onChange={(event) => setAvailability(event.target.value as AvailabilityFilter)}><option value="all">Any status</option><option value="available">Available</option><option value="unavailable">Unavailable</option></select></label><label className="filter-control sort-control"><span className="sr-only">Sort catalog</span><select value={sort} aria-label="Sort catalog" onChange={(event) => setSort(event.target.value)}><option value="recent">Recently added</option><option value="title">Title A–Z</option><option value="price-low">Price low–high</option><option value="price-high">Price high–low</option></select></label><div className="view-switch" aria-label="Catalog layout"><button className={view === 'grid' ? 'selected' : ''} aria-label="Grid view" onClick={() => setView('grid')}><LayoutGrid size={16} /></button><button className={view === 'list' ? 'selected' : ''} aria-label="List view" onClick={() => setView('list')}><List size={16} /></button></div></div></section>
    <div className="results-meta"><span><strong>{visibleItems.length}</strong> {visibleItems.length === 1 ? 'item' : 'items'} <span>in this view</span></span><span className="results-scope"><Check size={13} /> Live catalog</span></div>
    {visibleItems.length ? view === 'grid' ? <div className="collection-grid">{visibleItems.map((item) => <CollectionCard key={item.id} item={item} onOpen={onOpen} />)}</div> : <div className="inventory-table-wrap"><table className="inventory-table"><thead><tr><th>ITEM</th><th>TYPE</th><th>DETAILS</th><th>BASE PRICE</th><th>AVAILABILITY</th><th><span className="sr-only">Open</span></th></tr></thead><tbody>{visibleItems.map((item) => <tr key={item.id} onClick={() => onOpen(item)}><td><div className="table-title"><ItemSmall item={item} /><span><strong>{item.title}</strong><small>{item.id}</small></span></div></td><td><span className={`type-kicker ${item.type}`}>{item.type}</span></td><td>{item.type === 'book' ? `${item.author} · ${item.pages} pages` : `${item.discount}% discount`}</td><td className="table-price">{new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(item.price)}</td><td><span className={`status-pill ${item.availability}`}>{item.availability}</span></td><td><button className="quiet-icon" aria-label={`View ${item.title}`}><ChevronSmall /></button></td></tr>)}</tbody></table></div> : <EmptyCollection onClear={clear} />}
  </div>
}

import { ItemCover } from './item-cover'
function ItemSmall({ item }: { item: LibraryItem }) { return <ItemCover item={item} size="small" /> }
function ChevronSmall() { return <span className="chevron-small">›</span> }
