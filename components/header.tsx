"use client"

import { useState } from "react"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-primary/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2">
            <div className="text-2xl">🐱</div>
            <h1 className="text-xl font-bold text-primary">Mèo Yêu</h1>
          </div>

          <nav className="hidden md:flex gap-8">
            <a href="#care" className="text-foreground hover:text-primary transition">
              Chăm Sóc
            </a>
            <a href="#nutrition" className="text-foreground hover:text-primary transition">
              Dinh Dưỡng
            </a>
            <a href="#health" className="text-foreground hover:text-primary transition">
              Sức Khỏe
            </a>
            <a href="#behavior" className="text-foreground hover:text-primary transition">
              Hành Vi
            </a>
          </nav>

          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {isOpen && (
          <nav className="md:hidden pb-4 flex flex-col gap-4">
            <a href="#care" className="text-foreground hover:text-primary transition">
              Chăm Sóc
            </a>
            <a href="#nutrition" className="text-foreground hover:text-primary transition">
              Dinh Dưỡng
            </a>
            <a href="#health" className="text-foreground hover:text-primary transition">
              Sức Khỏe
            </a>
            <a href="#behavior" className="text-foreground hover:text-primary transition">
              Hành Vi
            </a>
          </nav>
        )}
      </div>
    </header>
  )
}
