import React from 'react'
import { NavLink } from 'react-router-dom'
import { LINES, PRODUCTS } from '../data'

export default function Home(){
  return (
    <main>
      <section className="border-b bg-fog">
        <div className="container py-16 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">Clean, effective skincare</h1>
            <p className="mt-4 text-lg opacity-80">Hydrate, firm, and balance with ingredient‑driven routines.</p>
            <div className="mt-6 flex gap-3 flex-wrap">
              <NavLink className="btn-primary" to="/line/dive-in">Explore DIVE‑IN</NavLink>
              <NavLink className="btn border" to="/journal">Read Journal</NavLink>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/3] w-full rounded-3xl bg-white shadow-inner" />
            <div className="absolute -bottom-3 -right-3 rounded-2xl bg-white px-4 py-2 shadow text-sm opacity-70">
              Vegan · Cruelty‑free · Dermatologist tested
            </div>
          </div>
        </div>
      </section>
      <section className="container py-12">
        <h2 className="text-2xl md:text-3xl font-bold">Collections</h2>
        <div className="mt-6 grid md:grid-cols-3 gap-6">
          {LINES.map(line => (
            <NavLink key={line.slug} to={`/line/${line.slug}`} className="card p-5 hover:shadow-md transition">
              <div className="aspect-[4/3] rounded-2xl" style={{background: line.color}} />
              <h3 className="mt-3 font-semibold">{line.name}</h3>
              <p className="text-sm opacity-70">{line.tagline}</p>
            </NavLink>
          ))}
        </div>
      </section>
      <section className="bg-fog border-y">
        <div className="container py-12">
          <h2 className="text-2xl md:text-3xl font-bold">Featured</h2>
          <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PRODUCTS.map(p => (
              <NavLink key={p.slug} to={`/product/${p.slug}`} className="card p-4 hover:shadow-md transition">
                <div className="aspect-square rounded-2xl bg-white" />
                <div className="mt-2 text-[11px] inline-flex items-center gap-1 rounded-full border px-2 py-0.5 opacity-80">{p.badge}</div>
                <h3 className="mt-2 font-semibold">{p.name}</h3>
                <div className="mt-1 font-semibold">{p.price} CVE</div>
              </NavLink>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}