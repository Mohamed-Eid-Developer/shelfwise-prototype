'use client'

import { useEffect } from 'react'
import { Check, Edit3, X } from 'lucide-react'
import { calculateMagazinePrice } from '@/lib/magazine-pricing'
import { formatPrice, type LibraryItem } from '@/lib/library-data'
import { ItemCover } from './item-cover'

export function ItemDialog({ item, onClose, onEdit, onToggleAvailability }: { item: LibraryItem | null; onClose: () => void; onEdit: (item: LibraryItem) => void; onToggleAvailability: (item: LibraryItem) => void }) {
  useEffect(() => {
    if (!item) return
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [item, onClose])
  if (!item) return null
  const pricing = item.type === 'magazine' ? calculateMagazinePrice(item.price, item.discount) : null
  return (
    <div className="dialog-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <section className="item-dialog" role="dialog" aria-modal="true" aria-labelledby="item-dialog-title">
        <button className="dialog-close icon-button" onClick={onClose} aria-label="Close details"><X size={18} /></button>
        <div className="dialog-cover-column"><ItemCover item={item} size="large" /><span className={`status-pill ${item.availability}`}>{item.availability === 'available' ? <Check size={13} /> : null}{item.availability}</span></div>
        <div className="dialog-details"><div className="eyebrow">{item.type === 'book' ? 'BOOK · PHYSICAL COPY' : 'MAGAZINE · PERIODICAL'}</div><h2 id="item-dialog-title">{item.title}</h2><div className="item-code">{item.id}</div>
          <div className="detail-grid">{item.type === 'book' ? <><Detail label="Author" value={item.author} /><Detail label="Pages" value={item.pages.toLocaleString()} /><Detail label="Language" value={item.language} /><Detail label="Base price" value={formatPrice(item.price)} /></> : <><Detail label="Base price" value={formatPrice(item.price)} /><Detail label="Discount" value={`${item.discount}%`} /><Detail label="Tax rate" value="5% fixed" /><Detail label="Final value" value={formatPrice(pricing?.finalValue ?? item.price)} highlight /></>}</div>
          {pricing && <div className="mini-breakdown"><div><span>Tax amount</span><strong>{formatPrice(pricing.taxAmount)}</strong></div><div><span>Discount amount</span><strong>−{formatPrice(pricing.discountAmount)}</strong></div><div><span>Price after tax</span><strong>{formatPrice(pricing.afterTax)}</strong></div></div>}
          <div className="detail-actions"><button className="button button-secondary" onClick={() => onEdit(item)}><Edit3 size={15} /> Edit item</button><button className="button button-primary" onClick={() => onToggleAvailability(item)}>{item.availability === 'available' ? 'Mark unavailable' : 'Mark available'}</button></div>
        </div>
      </section>
    </div>
  )
}

function Detail({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) { return <div className="detail-field"><span>{label}</span><strong className={highlight ? 'detail-highlight' : ''}>{value}</strong></div> }
