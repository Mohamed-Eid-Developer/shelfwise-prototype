'use client'

import { ArrowUpRight, BookOpen, MoreHorizontal } from 'lucide-react'
import { formatPrice, type LibraryItem } from '@/lib/library-data'
import { ItemCover } from './item-cover'

export function CollectionCard({ item, onOpen }: { item: LibraryItem; onOpen: (item: LibraryItem) => void }) {
  return <button className="collection-card" onClick={() => onOpen(item)}><div className="collection-cover-wrap"><ItemCover item={item} size="regular" /><span className={`status-pill ${item.availability}`}>{item.availability}</span><span className="card-open"><ArrowUpRight size={15} /></span></div><div className="collection-card-body"><div className={`type-kicker ${item.type}`}>{item.type === 'book' ? 'BOOK' : 'MAGAZINE'} <span>·</span> {item.id}</div><strong className="collection-title">{item.title}</strong><div className="collection-subtitle">{item.type === 'book' ? item.author : `${item.discount}% discount`}</div><div className="collection-card-footer"><span>{item.type === 'book' ? `${item.pages.toLocaleString()} pages` : '5% fixed tax'}</span><strong>{formatPrice(item.price)}</strong></div></div></button>
}

export function PageHeading({ eyebrow, title, description, action }: { eyebrow: string; title: string; description: string; action?: React.ReactNode }) {
  return <div className="page-heading"><div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p>{description}</p></div>{action}</div>
}

export function EmptyCollection({ onClear }: { onClear?: () => void }) {
  return <div className="empty-state"><div className="empty-mark"><BookOpen size={23} /></div><h3>Nothing in this aisle yet.</h3><p>Try another search or adjust the filters to see more of the collection.</p>{onClear && <button className="button button-secondary" onClick={onClear}>Clear filters</button>}</div>
}

export function RowMoreButton({ onClick, label }: { onClick: () => void; label: string }) {
  return <button className="quiet-icon" aria-label={label} onClick={onClick}><MoreHorizontal size={17} /></button>
}
