import React, { useState } from 'react'
import { NavLink, Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Line from './pages/Line.jsx'
import Product from './pages/Product.jsx'
import Journal from './pages/Journal.jsx'
import Article from './pages/Article.jsx'
import Stores from './pages/Stores.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import Policy from './pages/Policy.jsx'

export default function App(){
  const [menuOpen,setMenuOpen] = useState(false)
  return (
    <div className="min-h-screen bg-white text-ink">
      <header className="sticky top-0 z-40 bg-white/70 backdrop-blur border-b">
        <div className="container py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button aria-label="Menu" className="h-10 w-10 rounded-xl border flex flex-col items-center justify-center gap-1" onClick={()=>setMenuOpen(v=>!v)}>
              <span className="block h-0.5 w-5 bg-black"></span>
              <span className="block h-0.5 w-5 bg-black"></span>
              <span className="block h-0.5 w-5 bg-black"></span>
            </button>
            <NavLink to="/" className="font-semibold tracking-tight">Skincare Brand</NavLink>
          </div>
          <nav className="hidden md:flex items-center gap-5">
            <NavLink className="hover:underline" to="/line/dive-in">DIVE‑IN</NavLink>
            <NavLink className="hover:underline" to="/line/cellmazing">CELLMAZING</NavLink>
            <NavLink className="hover:underline" to="/line/balanceful">BALANCEFUL</NavLink>
            <NavLink className="hover:underline" to="/journal">Journal</NavLink>
            <NavLink className="hover:underline" to="/stores">Stores</NavLink>
            <NavLink className="hover:underline" to="/about">About</NavLink>
            <NavLink className="hover:underline" to="/contact">Contact</NavLink>
          </nav>
        </div>
        {menuOpen && (
          <div className="md:hidden border-t bg-white">
            <div className="container py-3 grid gap-3">
              <NavLink onClick={()=>setMenuOpen(false)} to="/line/dive-in">DIVE‑IN</NavLink>
              <NavLink onClick={()=>setMenuOpen(false)} to="/line/cellmazing">CELLMAZING</NavLink>
              <NavLink onClick={()=>setMenuOpen(false)} to="/line/balanceful">BALANCEFUL</NavLink>
              <NavLink onClick={()=>setMenuOpen(false)} to="/journal">Journal</NavLink>
              <NavLink onClick={()=>setMenuOpen(false)} to="/stores">Stores</NavLink>
              <NavLink onClick={()=>setMenuOpen(false)} to="/about">About</NavLink>
              <NavLink onClick={()=>setMenuOpen(false)} to="/contact">Contact</NavLink>
            </div>
          </div>
        )}
      </header>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/line/:slug" element={<Line/>} />
        <Route path="/product/:slug" element={<Product/>} />
        <Route path="/journal" element={<Journal/>} />
        <Route path="/journal/:slug" element={<Article/>} />
        <Route path="/stores" element={<Stores/>} />
        <Route path="/about" element={<About/>} />
        <Route path="/contact" element={<Contact/>} />
        <Route path="/policy" element={<Policy/>} />
      </Routes>
      <footer className="border-t mt-20">
        <div className="container py-10 text-sm opacity-70 flex flex-col md:flex-row items-center justify-between gap-3">
          <span>© {new Date().getFullYear()} Clean Rebuild Demo. Not affiliated with Torriden.</span>
          <nav className="flex items-center gap-4">
            <NavLink className="underline" to="/policy">Privacy & Terms</NavLink>
            <a className="underline" href="mailto:hello@example.com">Email</a>
          </nav>
        </div>
      </footer>
    </div>
  )
}