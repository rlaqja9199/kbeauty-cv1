import React from 'react'
import { useParams } from 'react-router-dom'
export default function Article(){
  const { slug } = useParams()
  return (
    <main className="container py-12 prose">
      <h1 className="text-3xl md:text-5xl font-extrabold">Article: {slug}</h1>
      <p className="opacity-80">Write your content here.</p>
    </main>
  )
}