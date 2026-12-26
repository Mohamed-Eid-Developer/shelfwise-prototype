'use client'

import { useMemo, useState } from 'react'
import { Search, SearchX, X } from 'lucide-react'
import type { LibraryItem } from '@/lib/library-data'
import { CollectionCard, EmptyCollection, PageHeading } from './collection-ui'

export function SearchView({ items, initialQuery, onOpen }: { items: LibraryItem[]; initialQuery: string; onOpen: (item: LibraryItem) => void }) {
  const [query, setQuery] = useState(initialQuery)
  const results = useMemo(() => query.trim() ? items.filter((item) => item.title.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase())) : [], [items, query])
  return <div className="page-wrap search-page"><PageHeading eyebrow="DISCOVERY · CATALOG SEARCH" title="Find your next idea." description="Search the library by title. Try a word, a phrase, or the whole title." />
    <div className="catalog-search-large"><Search size={21} /><input autoFocus aria-label="Search library titles" placeholder="What are you looking for?" value={query} onChange={(event) => setQuery(event.target.value)} onKeyDown={(event) => { if ((event.metaKey || event.ctrlKey) && event.key === 'a') return; if (event.key === 'Escape') setQuery('') }} /><span className="search-match-count">{query ? `${results.length} MATCH${results.length === 1 ? '' : 'ES'}` : 'TITLE SEARCH'}</span>{query && <button className="icon-button" aria-label="Clear search" onClick={() => setQuery('')}><X size={17} /></button>}</div>
    {!query.trim() ? <section className="search-empty-start"><div className="search-lens"><Search size={22} /></div><span className="eyebrow">A GOOD PLACE TO BEGIN</span><h2>Search by title.</h2><p>Books and magazines are both included. The search ignores capitalization.</p><div className="search-suggestions">{['Clean Code', 'Wired', 'Java'].map((example) => <button key={example} onClick={() => setQuery(example)}>{example}</button>)}</div></section> : results.length ? <section className="search-results"><div className="section-heading"><div><span className="eyebrow">MATCHING TITLES</span><h2>Results for “{query}”</h2></div><span className="count-chip">{results.length} FOUND</span></div><div className="collection-grid">{results.map((item) => <CollectionCard key={item.id} item={item} onOpen={onOpen} />)}</div></section> : <div className="no-search-results"><div className="empty-mark"><SearchX size={22} /></div><span className="eyebrow">NO MATCHES THIS TIME</span><h2>We couldn’t find “{query}”.</h2><p>Try another title or a shorter phrase. Search is matched against item titles.</p><button className="button button-secondary" onClick={() => setQuery('')}>Clear search</button><div className="search-tip">Tip: search is case-insensitive.</div></div>}
  </div>
}
