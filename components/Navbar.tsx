"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Stethoscope, Menu, X } from "lucide-react"
import { useState } from "react"

const LIENS = [
    { href: "/", label: "Offres d’emploi" },
    { href: "/a-propos", label: "À propos" },
    { href: "/contact", label: "Contact" },
]

export default function Navbar() {
    const pathname = usePathname()
    const [ouvert, setOuvert] = useState(false)

    if (pathname?.startsWith("/admin")) return null

    return (
        <header className="fixed inset-x-0 top-0 z-50 bg-[#124EA6] text-white">
            <nav aria-label="Navigation principale" className="mx-auto flex h-18 max-w-[1440px] items-center justify-between px-5 md:h-20 md:px-10">
                <Link href="/" className="flex items-center gap-2.5" onClick={() => setOuvert(false)}>
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white">
                        <Stethoscope size={22} className="text-[#124EA6]" strokeWidth={2.5} aria-hidden="true" />
                    </span>
                    <span className="text-xl font-extrabold tracking-tight">DocEmploi</span>
                </Link>

                <div className="hidden items-center gap-9 md:flex">
                    {LIENS.map((l) => (
                        <Link key={l.href} href={l.href} aria-current={pathname === l.href ? "page" : undefined}
                            className="border-b-2 border-transparent py-1 font-semibold text-white/85 transition-colors hover:text-white aria-[current=page]:border-white aria-[current=page]:text-white">
                            {l.label}
                        </Link>
                    ))}
                </div>

                <button type="button" onClick={() => setOuvert(!ouvert)} aria-expanded={ouvert} aria-controls="menu-mobile" aria-label={ouvert ? "Fermer le menu" : "Ouvrir le menu"}
                    className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#124EA6] md:hidden">
                    {ouvert ? <X size={22} /> : <Menu size={22} />}
                </button>
            </nav>
            {ouvert && (
                <div id="menu-mobile" className="border-t border-white/20 px-5 pb-6 pt-3 md:hidden">
                    {LIENS.map((l) => (
                        <Link key={l.href} href={l.href} onClick={() => setOuvert(false)} className="block py-3 text-lg font-bold">{l.label}</Link>
                    ))}
                </div>
            )}
        </header>
    )
}
