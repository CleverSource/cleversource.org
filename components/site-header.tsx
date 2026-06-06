import Link from "next/link"
import { FaGithub } from "react-icons/fa"

import { Button } from "@/components/ui/button"

const navItems = [
  { href: "/", label: "Portfolio" },
  { href: "/about", label: "About" },
]

export function SiteHeader() {
  return (
    <header className="mx-auto flex w-full max-w-5xl flex-col items-center gap-4 px-6 py-8 sm:flex-row sm:justify-between">
      <Button
        variant="ghost"
        size="lg"
        className="text-xl font-semibold tracking-normal"
        asChild
      >
        <Link href="/">Ryan</Link>
      </Button>
      <nav
        aria-label="Primary navigation"
        className="flex flex-wrap items-center justify-center gap-1"
      >
        {navItems.map((item) => (
          <Button key={item.href} asChild variant="ghost" size="sm">
            <Link href={item.href}>{item.label}</Link>
          </Button>
        ))}
        <Button asChild variant="ghost" size="sm">
          <a
            href="https://github.com/cleversource"
            rel="noreferrer"
            target="_blank"
          >
            <FaGithub data-icon="inline-start" />
            GitHub
          </a>
        </Button>
      </nav>
    </header>
  )
}
