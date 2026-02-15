"use client"

import Link from "next/link"
import { Button } from "./ui/button"
import { BookOpen, LogOut } from "lucide-react"
import { ModeToggle } from "./mode-toggle"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"

export default function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const router = useRouter()

  // Demo: Check local storage or similar to simulate auth persistence
  // Default to false, but you can toggle this in React DevTools or set localStorage item 'token' manually to test
  useEffect(() => {
    // In a real app, you'd check a real auth token or context here.
    // For demo purposes, we'll check localStorage.
    const token = localStorage.getItem("token")
    if (token) {
      setIsLoggedIn(true)
    }
  }, [])

  const handleLogout = () => {
    localStorage.removeItem("token")
    setIsLoggedIn(false)
    window.location.href = "/" // Force reload to clear state and redirect
  }

  return (
    <nav className="border-b bg-background transition-colors duration-300 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold text-foreground">
          <BookOpen className="h-6 w-6 text-blue-600 dark:text-blue-400" />
          <span>CampusToHire</span>
        </Link>
        <div className="flex items-center gap-4">
          {isLoggedIn && (
            <>
              <Link href="/dashboard" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
                Dashboard
              </Link>
              <Link href="/roadmap" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
                Roadmap
              </Link>
            </>
          )}
          <div className="flex items-center gap-2">
            <ModeToggle />
            
            {isLoggedIn ? (
              <Button variant="ghost" size="sm" onClick={handleLogout} className="gap-2 text-muted-foreground hover:text-foreground">
                <LogOut className="h-4 w-4" />
                Logout
              </Button>
            ) : (
              <>
                <Link href="/login">
                  <Button variant="ghost" size="sm">
                    Login
                  </Button>
                </Link>
                <Link href="/register">
                  <Button size="sm">
                    Get Started
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
