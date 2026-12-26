export type Availability = 'available' | 'unavailable'

export type BookItem = {
  id: string
  type: 'book'
  title: string
  price: number
  availability: Availability
  author: string
  pages: number
  language: 'English' | 'Arabic' | 'Bilingual'
  addedAt: number
  coverTone: number
}

export type MagazineItem = {
  id: string
  type: 'magazine'
  title: string
  price: number
  availability: Availability
  discount: number
  addedAt: number
  coverTone: number
}

export type LibraryItem = BookItem | MagazineItem

const day = 24 * 60 * 60 * 1000
const now = Date.now()

export const initialItems: LibraryItem[] = [
  { id: 'BK-1042', type: 'book', title: 'Clean Code', author: 'Robert C. Martin', pages: 464, language: 'English', price: 42, availability: 'available', addedAt: now - day * 2, coverTone: 0 },
  { id: 'BK-1038', type: 'book', title: 'Designing Data-Intensive Applications', author: 'Martin Kleppmann', pages: 616, language: 'English', price: 58, availability: 'unavailable', addedAt: now - day * 8, coverTone: 1 },
  { id: 'BK-1031', type: 'book', title: 'The Pragmatic Programmer', author: 'David Thomas & Andrew Hunt', pages: 352, language: 'English', price: 39, availability: 'available', addedAt: now - day * 14, coverTone: 2 },
  { id: 'BK-1026', type: 'book', title: 'Introduction to Algorithms', author: 'Thomas H. Cormen et al.', pages: 1312, language: 'English', price: 76, availability: 'available', addedAt: now - day * 18, coverTone: 3 },
  { id: 'BK-1022', type: 'book', title: 'أساسيات البرمجة بلغة جافا', author: 'د. أحمد محمود', pages: 328, language: 'Arabic', price: 31, availability: 'available', addedAt: now - day * 24, coverTone: 4 },
  { id: 'BK-1017', type: 'book', title: 'Eloquent JavaScript', author: 'Marijn Haverbeke', pages: 472, language: 'English', price: 36, availability: 'unavailable', addedAt: now - day * 30, coverTone: 5 },
  { id: 'BK-1011', type: 'book', title: 'Computer Networks', author: 'Andrew S. Tanenbaum', pages: 960, language: 'English', price: 64, availability: 'available', addedAt: now - day * 36, coverTone: 0 },
  { id: 'BK-1004', type: 'book', title: 'الذكاء الاصطناعي: مدخل حديث', author: 'د. منى عبدالعزيز', pages: 412, language: 'Arabic', price: 48, availability: 'available', addedAt: now - day * 42, coverTone: 1 },
  { id: 'MG-0208', type: 'magazine', title: 'Wired — The AI Issue', price: 12, availability: 'available', discount: 10, addedAt: now - day * 1, coverTone: 2 },
  { id: 'MG-0205', type: 'magazine', title: 'MIT Technology Review', price: 14, availability: 'available', discount: 5, addedAt: now - day * 5, coverTone: 3 },
  { id: 'MG-0201', type: 'magazine', title: 'Communications of the ACM', price: 18, availability: 'unavailable', discount: 15, addedAt: now - day * 9, coverTone: 4 },
  { id: 'MG-0196', type: 'magazine', title: 'IEEE Spectrum', price: 11, availability: 'available', discount: 0, addedAt: now - day * 13, coverTone: 5 },
  { id: 'MG-0191', type: 'magazine', title: 'The New Stack Journal', price: 9, availability: 'available', discount: 8, addedAt: now - day * 20, coverTone: 0 },
  { id: 'MG-0187', type: 'magazine', title: 'Linux Magazine', price: 10, availability: 'unavailable', discount: 12, addedAt: now - day * 27, coverTone: 1 },
]

export function formatPrice(value: number) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value)
}
