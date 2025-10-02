import React from 'react'
import { useParams, NavLink } from 'react-router-dom'
import { PRODUCTS, LINES } from '../data'

export default function Product(){
  const { slug } = useParams()
  const p = PRODUCTS.find(p => p.slug === slug)
  if(!p) return <div className="container py-16">Product not found.</div>
  const line = LINES.find(l => l.slug === p.line)
  return (
    <main className="container py-12">
      <div className="grid md:grid-cols-2 gap-8">
        <div className="aspect-square rounded-3xl bg-fog" />
        <div>
          <nav className="text-sm opacity-70"><NavLink to={`/line/${line.slug}`}>{line.name}</NavLink> / {p.name}</nav>
          <h1 className="mt-2 text-3xl font-extrabold">{p.name}</h1>
          <div className="mt-2 text-xl font-semibold">{p.price} CVE</div>
          <p className="mt-4 opacity-80">Short description placeholder. Replace with your own copy and ingredient highlights.</p>
          <div className="mt-6 flex gap-3">
            <a className="btn-primary" href="#buy">Buy / WhatsApp</a>
            <a className="btn border" href="#howto">How to use</a>
          </div>
          <ul className="mt-8 space-y-2 text-sm list-disc pl-5 opacity-80">
            <li>Key claim 1 (placeholder)</li>
            <li>Key claim 2 (placeholder)</li>
            <li>Dermatologically tested (placeholder)</li>
          </ul>
        </div>
      </div>
      <section className="mt-16 grid md:grid-cols-3 gap-6">
        <div className="card p-5"><h3 className="font-semibold">Ingredients</h3><p className="text-sm opacity-80 mt-2">INCI list placeholder.</p></div>
        <div className="card p-5"><h3 className="font-semibold">How to use</h3><p className="text-sm opacity-80 mt-2">Usage steps placeholder.</p></div>
        <div className="card p-5"><h3 className="font-semibold">FAQ</h3><p className="text-sm opacity-80 mt-2">FAQ placeholder.</p></div>
      </section>
    </main>
  )
}