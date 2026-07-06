import AuthButtons from "../auth/AuthButtons"
import type { Session } from "next-auth"
import Link from "next/link"

type NavbarProps = {
  session: Session | null
}

export default function Navbar({ session }: NavbarProps) {
  return (
    <header className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        
        {/* Left - Logo */}
        <Link href="/" className="text-lg font-bold tracking-tight">
          🌍 Travel Explorer
        </Link>

        {/* Center - Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
          <Link href="/" className="hover:text-black transition">
            Home
          </Link>
          <Link href="/explore" className="hover:text-black transition">
            Explore
          </Link>
          <Link href="/favorites" className="hover:text-black transition">
            Favorites
          </Link>
          <Link href="/trips" className="hover:text-black transition">
            My Trips
          </Link>
        </nav>

        {/* Right - Auth */}
        
        <AuthButtons session={session} />
      </div>
    </header>
  )
}