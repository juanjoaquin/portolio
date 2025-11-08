"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X } from "lucide-react"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const items = [
    { label: "Home", href: "/" },
    { label: "Blog", href: "/blog" },
    { label: "Projects", href: "/projects" },
    { label: "Shorts", href: "/shorts" },
    { label: "About", href: "/about" },
  ]

  return (
    <>
      {/* Desktop Navbar */}
      <nav className="hidden md:flex fixed top-4 left-1/2 -translate-x-1/2 bg-neutral-900/80 backdrop-blur-md border border-neutral-800 text-sm text-neutral-200 rounded-full px-6 py-2.5 items-center gap-6 shadow-lg z-50 hover:shadow-indigo-500/10 transition-shadow duration-300">
        {items.map((item, idx) => (
          <Link
            key={idx}
            href={item.href}
            className="relative hover:text-indigo-400 transition-colors duration-200 group"
          >
            {item.label}
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-indigo-400 group-hover:w-full transition-all duration-300" />
          </Link>
        ))}
      </nav>

      {/* Mobile Navbar */}
      <nav className="md:hidden fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)]">
        <div className="bg-neutral-900/80 backdrop-blur-md border border-neutral-800 text-sm text-neutral-200 rounded-full px-4 py-2.5 shadow-lg">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center gap-2 w-full justify-between hover:text-indigo-400 transition-colors duration-200"
            aria-label="Toggle menu"
          >
            <span className="font-medium">Menu</span>
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {isOpen && (
          <div className="mt-2 bg-neutral-900/95 backdrop-blur-md border border-neutral-800 rounded-2xl shadow-xl overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
            {items.map((item, idx) => (
              <Link
                key={idx}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="block px-6 py-3 text-neutral-200 hover:text-indigo-400 hover:bg-neutral-800/50 transition-all duration-200 border-b border-neutral-800 last:border-b-0"
              >
                {item.label}
              </Link>
            ))}
          </div>
        )}
      </nav>

      {/* Overlay for mobile menu */}
      {isOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/20 backdrop-blur-sm z-40 animate-in fade-in duration-200"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  )
}