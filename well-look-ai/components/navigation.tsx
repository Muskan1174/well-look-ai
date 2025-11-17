"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 font-bold text-xl text-primary hover:text-primary/80 transition"
          >
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground text-sm font-bold">W</span>
            </div>
            <span className="hidden sm:inline">WellLook AI</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            <Link href="/">
              <Button variant="ghost">Home</Button>
            </Link>
            <Link href="/skincare">
              <Button variant="ghost">Skincare</Button>
            </Link>
            <Link href="/mental-health">
              <Button variant="ghost">Mental Health</Button>
            </Link>
            <Link href="/fitness">
              <Button variant="ghost">Fitness</Button>
            </Link>
            <Link href="/about">
              <Button variant="ghost">About</Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2 animate-fade-in">
            <Link href="/" onClick={() => setIsOpen(false)}>
              <Button variant="ghost" className="w-full justify-start">
                Home
              </Button>
            </Link>
            <Link href="/skincare" onClick={() => setIsOpen(false)}>
              <Button variant="ghost" className="w-full justify-start">
                Skincare
              </Button>
            </Link>
            <Link href="/mental-health" onClick={() => setIsOpen(false)}>
              <Button variant="ghost" className="w-full justify-start">
                Mental Health
              </Button>
            </Link>
            <Link href="/fitness" onClick={() => setIsOpen(false)}>
              <Button variant="ghost" className="w-full justify-start">
                Fitness
              </Button>
            </Link>
            <Link href="/about" onClick={() => setIsOpen(false)}>
              <Button variant="ghost" className="w-full justify-start">
                About
              </Button>
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}
