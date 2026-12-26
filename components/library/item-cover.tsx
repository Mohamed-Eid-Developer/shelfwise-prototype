import { BookOpen, Newspaper } from 'lucide-react'
import type { LibraryItem } from '@/lib/library-data'

export function ItemCover({ item, size = 'regular' }: { item: LibraryItem; size?: 'small' | 'regular' | 'large' }) {
  const isBook = item.type === 'book'
  const Icon = isBook ? BookOpen : Newspaper
  return (
    <div className={`item-cover cover-tone-${item.coverTone % 6} cover-${item.type} cover-${size}`} role="img" aria-label={`${isBook ? 'Book' : 'Magazine'} cover for ${item.title}`}>
      <span className="cover-overline">{isBook ? 'NORTH HALL · PRESS' : 'NORTH HALL · PERIODICAL'}</span>
      <Icon className="cover-icon" size={size === 'small' ? 18 : size === 'large' ? 38 : 26} strokeWidth={1.2} />
      <span className="cover-title">{item.title.split(/[—:]/)[0]}</span>
      <span className="cover-rule" />
      <span className="cover-author">{isBook ? item.author : 'CURRENT EDITION'}</span>
    </div>
  )
}
