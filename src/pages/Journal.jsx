import React from 'react'
import { NavLink } from 'react-router-dom'
import { ARTICLES } from '../data'

export default function Journal(){
  return (
    <main className="container py-12">
      <h1 className="text-3xl md:text-5xl font-extrabold">Journal</h1>
      <div className="mt-6 grid md:grid-cols-2 gap-6">
        {ARTICLES.map(a => (
          <NavLink key={a.slug} to={`/journal/${a.slug}`} className="card p-5 hover:shadow-md">
            <div className="aspect-[4/3] rounded-2xl bg-fog" />
            <h3 className="mt-3 font-semibold">{a.title}</h3>
            <div className="text-sm opacity-60">{a.date}</div>
          </NavLink>
        ))}
      </div>
    </main>
  )
}