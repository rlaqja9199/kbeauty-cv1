import React from 'react'
export default function Contact(){
  return (
    <main className="container py-12">
      <h1 className="text-3xl md:text-5xl font-extrabold">Contact</h1>
      <form className="mt-6 max-w-xl card p-6 grid gap-3" action="mailto:hello@example.com" method="post" encType="text/plain">
        <label className="text-sm opacity-70">Name</label>
        <input className="rounded-xl border px-3 py-2" name="name" required />
        <label className="text-sm opacity-70">Email</label>
        <input type="email" className="rounded-xl border px-3 py-2" name="email" required />
        <label className="text-sm opacity-70">Message</label>
        <textarea className="rounded-xl border px-3 py-2 h-28" name="message" />
        <button className="btn-primary">Send</button>
      </form>
    </main>
  )
}