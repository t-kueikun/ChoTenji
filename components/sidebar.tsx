"use client"

import Link from "next/link"
import { Home, Bookmark, Info, LayoutGrid } from "lucide-react"

export function Sidebar() {
    return (
        <aside className="fixed right-0 top-0 h-screen w-16 md:w-20 border-l bg-sidebar z-50 flex flex-col items-center py-8 gap-12">
            {/* Brand / Logo */}
            <Link href="/" className="font-bold text-xl tracking-tighter [writing-mode:vertical-rl] text-sidebar-foreground hover:opacity-70 transition-opacity">
                NKOU!
            </Link>

            {/* Nav Items */}
            <nav className="flex flex-col items-center gap-8 flex-1 justify-center">
                <NavItem href="/" icon={Home} label="Home" />
                <NavItem href="#" icon={LayoutGrid} label="List" />
                <NavItem href="#" icon={Bookmark} label="Fav" />
                <NavItem href="#" icon={Info} label="About" />
            </nav>

            {/* Footer / Year */}
            <div className="text-[10px] font-mono text-muted-foreground [writing-mode:vertical-rl] tracking-widest">
                2026
            </div>
        </aside>
    )
}

function NavItem({ href, icon: Icon, label }: { href: string; icon: any; label: string }) {
    return (
        <Link
            href={href}
            className="group flex flex-col items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
        >
            <div className="p-2 rounded-full group-hover:bg-muted transition-colors">
                <Icon strokeWidth={1.5} className="w-5 h-5" />
            </div>
            <span className="text-[10px] uppercase tracking-wider font-medium [writing-mode:vertical-rl] hidden md:block">
                {label}
            </span>
        </Link>
    )
}
