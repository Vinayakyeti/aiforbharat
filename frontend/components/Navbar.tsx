import Link from "next/link"
import { Button } from "./ui/button"
import { BookOpen, User } from "lucide-react"

export default function Navbar() {
  return (
    <nav className="border-b bg-white">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold text-slate-900">
          <BookOpen className="h-6 w-6 text-blue-600" />
          <span>CampusToHire</span>
        </Link>
        <div className="flex items-center gap-4">
          <Link href="/dashboard" className="text-sm font-medium text-slate-700 hover:text-blue-600">
            Dashboard
          </Link>
          <Link href="/roadmap" className="text-sm font-medium text-slate-700 hover:text-blue-600">
            Roadmap
          </Link>
          <div className="flex items-center gap-2">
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
          </div>
        </div>
      </div>
    </nav>
  )
}
