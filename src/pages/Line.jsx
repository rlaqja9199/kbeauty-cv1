import React from 'react'
import { useParams, NavLink } from 'react-router-dom'
import { LINES, PRODUCTS } from '../data'

export default function Line(){
  const { slug } = useParams()
  const line = LINES.find(l => l.slug === slug)
  const items = PRODUCTS.filter(p => p.line === slug)
  if(!line) return <div className="container py-16">Line not found.</div>
  return (
    <main>
      <section className="border-b">
        <div className="container py-12">
          <h1 className="text-3xl md:text-5xl font-extrabold">{line.name}</h1>
          <p className="mt-2 opacity-80">{line.tagline}</p>
        </div>
      </section>
      <section className="container py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map(p => (
            <NavLink key={p.slug} to={`/product/${p.slug}`} className="card p-4 hover:shadow-md">
              <div className="aspect-square rounded-2xl bg-white" />
              <h3 className="mt-2 font-semibold">{p.name}</h3>
              <div className="mt-1 font-semibold">{p.price} CVE</div>
            </NavLink>
          ))}
        </div>
      </section>
    </main>
  )
}