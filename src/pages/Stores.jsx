import React from 'react'
export default function Stores(){
  return (
    <main className="container py-12">
      <h1 className="text-3xl md:text-5xl font-extrabold">Stores</h1>
      <div className="mt-6 grid md:grid-cols-2 gap-6">
        <div className="card p-5"><h3 className="font-semibold">Mindelo</h3><p className="text-sm opacity-80">Address placeholder. Add Google Maps link.</p></div>
        <div className="card p-5"><h3 className="font-semibold">Praia</h3><p className="text-sm opacity-80">Address placeholder. Add Google Maps link.</p></div>
      </div>
    </main>
  )
}