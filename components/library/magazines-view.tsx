'use client'

import { useEffect, useState } from 'react'
import { ArrowRight, Check, ExternalLink, Info, Plus, RefreshCw, ReceiptText } from 'lucide-react'
import { calculateMagazinePrice, MAGAZINE_TAX_RATE } from '@/lib/magazine-pricing'
import { formatPrice, type LibraryItem, type MagazineItem } from '@/lib/library-data'
import { Button } from '@/components/ui/button'
import { ItemCover } from './item-cover'
import { PageHeading } from './collection-ui'

export function MagazinesView({ items, onOpen, onAdd, onSave }: { items: MagazineItem[]; onOpen: (item: LibraryItem) => void; onAdd: () => void; onSave: (id: string, price: number, discount: number) => void }) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? '')
  const active = items.find((item) => item.id === activeId) ?? items[0]
  const [basePrice, setBasePrice] = useState(active?.price ?? 12)
  const [discount, setDiscount] = useState(active?.discount ?? 10)
  const [saved, setSaved] = useState(true)
  useEffect(() => { if (active) { setBasePrice(active.price); setDiscount(active.discount); setSaved(true) } }, [active?.id, active?.price, active?.discount])
  const calculation = calculateMagazinePrice(basePrice, discount)
  const choose = (item: MagazineItem) => { setActiveId(item.id); setBasePrice(item.price); setDiscount(item.discount); setSaved(true) }
  const updatePrice = (value: number) => { setBasePrice(Math.max(0, Number.isFinite(value) ? value : 0)); setSaved(false) }
  const updateDiscount = (value: number) => { setDiscount(Math.min(100, Math.max(0, Number.isFinite(value) ? value : 0))); setSaved(false) }
  return <div className="page-wrap magazines-page"><PageHeading eyebrow="THE PERIODICALS · 5% FIXED TAX" title="Ideas, issue by issue." description="A dedicated shelf for magazines, with transparent pricing and a live calculator." action={<Button className="button button-primary" onClick={onAdd}><Plus data-icon="inline-start" /> Add magazine</Button>} />
    <div className="magazine-workspace"><section className="magazine-shelf"><div className="section-heading"><div><span className="eyebrow">ON THE SHELF</span><h2>Current periodicals</h2></div><span className="count-chip">{items.length} ISSUES</span></div><div className="magazine-list">{items.map((item) => <div key={item.id} className={`magazine-list-item ${active?.id === item.id ? 'active' : ''}`}><button className="magazine-select" onClick={() => choose(item)} aria-label={`Calculate price for ${item.title}`}><ItemCover item={item} size="small" /><span className="magazine-list-title"><strong>{item.title}</strong><small>{item.id} <span>·</span> {item.availability}</small></span><span className="magazine-list-price">{formatPrice(item.price)}</span></button><button className="magazine-detail-link" aria-label={`View details for ${item.title}`} onClick={() => onOpen(item)}><ExternalLink size={13} /></button></div>)}</div><div className="shelf-note"><span className="online-dot" /> Magazine inventory is managed separately from books.</div></section>
    <section className="calculator-card"><div className="calculator-header"><div><span className="eyebrow">LIVE PRICING</span><h2>Magazine value</h2><p>Adjust the base price or discount to preview the total.</p></div><div className="tax-stamp"><strong>5%</strong><span>FIXED TAX</span></div></div>
      {active ? <><div className="selected-magazine"><ItemCover item={active} size="small" /><div><strong>{active.title}</strong><span>{active.id}</span></div><span className={`status-pill ${active.availability}`}>{active.availability}</span></div>
      <div className="calculator-inputs"><label className="calculator-field"><span>Base price</span><div className="currency-input"><span>$</span><input aria-label="Magazine base price" type="number" min="0" step="0.01" value={basePrice} onChange={(event) => updatePrice(Number(event.target.value))} /></div></label><label className="calculator-field"><span>Discount rate</span><div className="percent-input"><input aria-label="Discount percent" type="number" min="0" max="100" step="1" value={discount} onChange={(event) => updateDiscount(Number(event.target.value))} /><span>%</span></div></label></div>
      <label className="discount-slider-label" htmlFor="discount-slider"><span>Discount adjustment</span><span>{discount}%</span></label><input className="discount-slider" id="discount-slider" type="range" min="0" max="50" value={Math.min(discount, 50)} onChange={(event) => updateDiscount(Number(event.target.value))} aria-label="Adjust discount rate" />
      <div className="price-breakdown"><div className="breakdown-heading"><span><ReceiptText size={15} /> Calculation breakdown</span><span className="formula-chip">5% tax</span></div><div className="breakdown-row"><span>Base price</span><strong>{formatPrice(calculation.basePrice)}</strong></div><div className="breakdown-row"><span>Tax amount <small>({MAGAZINE_TAX_RATE * 100}%)</small></span><strong>+ {formatPrice(calculation.taxAmount)}</strong></div><div className="breakdown-row"><span>Price after tax</span><strong>{formatPrice(calculation.afterTax)}</strong></div><div className="breakdown-row discount-row"><span>Discount amount <small>({discount}%)</small></span><strong>− {formatPrice(calculation.discountAmount)}</strong></div><div className="breakdown-total"><span>FINAL MAGAZINE VALUE</span><strong>{formatPrice(calculation.finalValue)}</strong></div></div>
      <div className="calculation-note"><Info size={15} /><span>Preview formula: base + 5% tax − discount on base price. The supplied materials did not include the Java pricing methods.</span></div>
      <button className={`button ${saved ? 'button-secondary' : 'button-primary'} save-pricing`} onClick={() => { onSave(active.id, calculation.basePrice, discount); setSaved(true) }}>{saved ? <><Check size={15} /> Pricing saved</> : <><Check size={15} /> Save pricing changes</>}</button>
      </> : <div className="calculator-empty"><ReceiptText size={23} /><strong>No magazines to calculate.</strong><button className="text-link" onClick={onAdd}>Add a magazine <ArrowRight size={14} /></button></div>}
    </section></div>
    <div className="magazine-footnote"><RefreshCw size={14} /><span>Tax is fixed at 5%. Pricing edits update your local prototype inventory only.</span></div>
  </div>
}
