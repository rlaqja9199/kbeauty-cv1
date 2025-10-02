import React from 'react'
export default function About(){
  return (
    <main className="container py-12">
      <h1 className="text-3xl md:text-5xl font-extrabold">About the Brand</h1>
      <p className="mt-4 opacity-80">Tell your origin story, values (vegan/cruelty-free), and R&D approach here.</p>
      <div className="mt-8 grid md:grid-cols-3 gap-6">
        <div className="card p-5"><h3 className="font-semibold">Clean</h3><p className="text-sm opacity-80 mt-2">Free‑from philosophy placeholder.</p></div>
        <div className="card p-5"><h3 className="font-semibold">Science</h3><p className="text-sm opacity-80 mt-2">Clinical/derm testing placeholder.</p></div>
        <div className="card p-5"><h3 className="font-semibold">Planet</h3><p className="text-sm opacity-80 mt-2">Sustainability claims placeholder.</p></div>
      </div>
    </main>
  )
}