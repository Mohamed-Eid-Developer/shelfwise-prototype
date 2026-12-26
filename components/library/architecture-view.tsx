import { Blocks, Boxes, Code2, GitBranch, Layers3, ShieldCheck } from 'lucide-react'

const layers = [
  { icon: Blocks, name: 'LibraryItem', role: 'Shared catalog identity', fields: 'id · title · basePrice · availability', tone: 'architecture-navy' },
  { icon: Code2, name: 'Book extends LibraryItem', role: 'Programming & education', fields: 'author · pageCount · language', tone: 'architecture-sage' },
  { icon: Layers3, name: 'Magazine extends LibraryItem', role: 'Periodical pricing rules', fields: 'discount · tax · finalValue', tone: 'architecture-gold' },
]

export function ArchitectureView() {
  return <div className="page-wrap architecture-page"><div className="page-heading"><div><div className="eyebrow">ABOUT THE PROTOTYPE</div><h1>Designed around the collection.</h1><p>A clear digital expression of the project’s object-oriented library model.</p></div></div>
    <section className="architecture-hero"><div className="architecture-hero-copy"><span className="eyebrow">SYSTEM OVERVIEW</span><h2>One library.<br />Two specialized item types.</h2><p>Every record shares a reliable catalog identity. Books and magazines extend that foundation with the details and rules specific to each format.</p><div className="tech-tags"><span>Next.js</span><span>React</span><span>TypeScript</span><span>Local prototype data</span></div></div><div className="architecture-visual" aria-hidden="true"><div className="architecture-orbit orbit-one"/><div className="architecture-orbit orbit-two"/><div className="architecture-node node-core"><Boxes size={24} strokeWidth={1.6} /></div><div className="architecture-node node-book"><Code2 size={18} /></div><div className="architecture-node node-mag"><Layers3 size={18} /></div><div className="architecture-connector connector-one"/><div className="architecture-connector connector-two"/></div></section>
    <div className="section-heading architecture-section-title"><div><span className="eyebrow">DOMAIN MODEL</span><h2>Inheritance, made practical.</h2></div><span className="section-note">Conceptual model based on the supplied project description</span></div>
    <div className="architecture-cards">{layers.map(({ icon: Icon, name, role, fields, tone }) => <article className="architecture-card" key={name}><div className={`architecture-icon ${tone}`}><Icon size={20} /></div><div className="eyebrow">{name.startsWith('Library') ? 'BASE CLASS' : 'CONCRETE CLASS'}</div><h3>{name}</h3><p>{role}</p><div className="field-list">{fields.split(' · ').map((field) => <span key={field}>{field}</span>)}</div></article>)}</div>
    <section className="architecture-note"><div className="note-emblem"><ShieldCheck size={19} /></div><div><strong>Prototype boundary</strong><p>This frontend uses sample catalog records and browser storage. It does not connect to or represent a live Java backend.</p></div><GitBranch size={17} className="note-branch" /></section>
  </div>
}
