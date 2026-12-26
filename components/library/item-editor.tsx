'use client'

import { useEffect, useState } from 'react'
import { BookOpen, Check, Newspaper, X } from 'lucide-react'
import type { LibraryItem } from '@/lib/library-data'
import { PageHeading } from './collection-ui'

export type DraftType = 'book' | 'magazine'
type Draft = { type: DraftType; id: string; title: string; price: string; availability: 'available' | 'unavailable'; author: string; pages: string; language: 'English' | 'Arabic' | 'Bilingual'; discount: string }
const blankDraft = (type: DraftType): Draft => ({ type, id: '', title: '', price: '', availability: 'available', author: '', pages: '', language: 'English', discount: '0' })

export function ItemEditor({ initial, initialType, existingIds = [], onCancel, onSave }: { initial?: LibraryItem; initialType?: DraftType; existingIds?: string[]; onCancel: () => void; onSave: (item: LibraryItem) => void }) {
  const [draft, setDraft] = useState<Draft>(() => initial ? { type: initial.type, id: initial.id, title: initial.title, price: String(initial.price), availability: initial.availability, author: initial.type === 'book' ? initial.author : '', pages: initial.type === 'book' ? String(initial.pages) : '', language: initial.type === 'book' ? initial.language : 'English', discount: initial.type === 'magazine' ? String(initial.discount) : '0' } : blankDraft(initialType ?? 'book'))
  const [errors, setErrors] = useState<Record<string, string>>({})
  useEffect(() => { if (initialType && !initial) setDraft(blankDraft(initialType)) }, [initialType, initial])
  const update = (key: keyof Draft, value: string) => { setDraft((current) => ({ ...current, [key]: value })); setErrors((current) => ({ ...current, [key]: '' })) }
  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const next: Record<string, string> = {}
    if (!draft.title.trim()) next.title = 'Enter a title to continue.'
    if (!draft.id.trim()) next.id = 'Enter a unique item ID.'
    else if (existingIds.some((id) => id.trim().toLocaleLowerCase() === draft.id.trim().toLocaleLowerCase() && id.trim().toLocaleLowerCase() !== initial?.id.trim().toLocaleLowerCase())) next.id = 'This ID is already in the catalog.'
    if (!Number.isFinite(Number(draft.price)) || Number(draft.price) < 0 || draft.price === '') next.price = 'Price must be zero or more.'
    if (draft.type === 'book' && !draft.author.trim()) next.author = 'Enter the author name.'
    if (draft.type === 'book' && (!Number.isInteger(Number(draft.pages)) || Number(draft.pages) < 1)) next.pages = 'Pages must be a whole number greater than zero.'
    if (draft.type === 'magazine' && (!Number.isFinite(Number(draft.discount)) || Number(draft.discount) < 0 || Number(draft.discount) > 100)) next.discount = 'Discount must be between 0 and 100%.'
    if (Object.keys(next).length) { setErrors(next); return }
    const common = { id: draft.id.trim(), title: draft.title.trim(), price: Number(draft.price), availability: draft.availability, addedAt: initial?.addedAt ?? Date.now(), coverTone: initial?.coverTone ?? Math.floor(Math.random() * 6) }
    onSave(draft.type === 'book' ? { ...common, type: 'book', author: draft.author.trim(), pages: Number(draft.pages), language: draft.language } : { ...common, type: 'magazine', discount: Number(draft.discount) })
  }
  return <div className="page-wrap add-page"><PageHeading eyebrow={initial ? 'EDIT CATALOG RECORD' : 'GROW THE COLLECTION'} title={initial ? 'Refine this record.' : 'Make room for more.'} description={initial ? 'Update the details for this catalog item.' : 'Choose a format, then add the details that belong to it.'} />
    {!initial && <div className="type-selector" role="group" aria-label="Choose the item type"><button className={`type-choice ${draft.type === 'book' ? 'selected' : ''}`} onClick={() => { setDraft(blankDraft('book')); setErrors({}) }}><span className="type-choice-icon book-choice-icon"><BookOpen size={21} /></span><span><strong>Add a book</strong><small>Author, page count & language</small></span><span className="choice-radio">{draft.type === 'book' && <Check size={12} />}</span></button><button className={`type-choice ${draft.type === 'magazine' ? 'selected' : ''}`} onClick={() => { setDraft(blankDraft('magazine')); setErrors({}) }}><span className="type-choice-icon magazine-choice-icon"><Newspaper size={21} /></span><span><strong>Add a magazine</strong><small>Discount & magazine tax</small></span><span className="choice-radio">{draft.type === 'magazine' && <Check size={12} />}</span></button></div>}
    <form className="item-form" onSubmit={submit} noValidate><div className="form-section-heading"><div><span className="eyebrow">{draft.type === 'book' ? 'BOOK RECORD' : 'MAGAZINE RECORD'}</span><h2>{draft.type === 'book' ? 'The details of the book' : 'The details of the issue'}</h2></div><span className={`type-kicker ${draft.type}`}>{draft.type === 'book' ? 'BOOK' : 'MAGAZINE'}</span></div>
      <div className="form-grid"><FormField label="Title" error={errors.title}><input autoComplete="off" placeholder={draft.type === 'book' ? 'e.g. The Pragmatic Programmer' : 'e.g. IEEE Spectrum'} value={draft.title} onChange={(event) => update('title', event.target.value)} aria-invalid={!!errors.title} /></FormField><FormField label="Unique item ID" error={errors.id}><input placeholder={draft.type === 'book' ? 'e.g. BK-1049' : 'e.g. MG-0212'} value={draft.id} onChange={(event) => update('id', event.target.value)} aria-invalid={!!errors.id} /></FormField><FormField label="Base price (USD)" error={errors.price}><input type="number" min="0" step="0.01" placeholder="0.00" value={draft.price} onChange={(event) => update('price', event.target.value)} aria-invalid={!!errors.price} /></FormField><FormField label="Availability"><select value={draft.availability} onChange={(event) => update('availability', event.target.value)}><option value="available">Available</option><option value="unavailable">Unavailable</option></select></FormField>
        {draft.type === 'book' ? <><FormField label="Author name" error={errors.author}><input placeholder="Author or authors" value={draft.author} onChange={(event) => update('author', event.target.value)} aria-invalid={!!errors.author} /></FormField><FormField label="Number of pages" error={errors.pages}><input type="number" min="1" step="1" placeholder="e.g. 320" value={draft.pages} onChange={(event) => update('pages', event.target.value)} aria-invalid={!!errors.pages} /></FormField><FormField label="Language"><select value={draft.language} onChange={(event) => update('language', event.target.value)}><option>English</option><option>Arabic</option><option>Bilingual</option></select></FormField></> : <FormField label="Discount percentage" error={errors.discount}><div className="percent-input form-percent"><input type="number" min="0" max="100" step="1" placeholder="0" value={draft.discount} onChange={(event) => update('discount', event.target.value)} aria-invalid={!!errors.discount} /><span>%</span></div></FormField>}</div>
      <div className="form-footer"><span><span className="form-required">*</span> Required fields</span><div><button type="button" className="button button-secondary" onClick={onCancel}>Cancel</button><button type="submit" className="button button-primary"><Check size={15} /> {initial ? 'Save changes' : 'Save to library'}</button></div></div>
    </form>
  </div>
}

function FormField({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return <label className={`form-field ${error ? 'has-error' : ''}`}><span>{label}</span>{children}{error && <small className="field-error">{error}</small>}</label>
}
