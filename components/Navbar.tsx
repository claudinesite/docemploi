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
                    <Stethoscope size={30} strokeWidth={2.25} aria-hidden="true" />
                    <span className="text-2xl font-bold">DocEmploi</span>
                </Link>

                <div className="hidden items-center divide-x divide-white/60 md:flex">
                    {LIENS.map((l) => (
                        <span key={l.href} className="px-5 last:pr-0">
                            <Link href={l.href} aria-current={pathname === l.href ? "page" : undefined}
                                className="text-[15px] uppercase underline-offset-8 hover:underline aria-[current=page]:underline aria-[current=page]:decoration-2">
                                {l.label}
                            </Link>
                        </span>
                    ))}
                </div>

                <button type="button" onClick={() => setOuvert(!ouvert)} aria-expanded={ouvert} aria-controls="menu-mobile" aria-label={ouvert ? "Fermer le menu" : "Ouvrir le menu"}
                    className="flex h-11 w-11 items-center justify-center rounded-lg bg-white text-[#124EA6] md:hidden">
                    {ouvert ? <X size={22} /> : <Menu size={22} />}
                </button>
            </nav>
            {ouvert && (
                <div id="menu-mobile" className="border-t border-white/20 px-5 pb-6 pt-3 md:hidden">
                    {LIENS.map((l) => (
                        <Link key={l.href} href={l.href} onClick={() => setOuvert(false)} className="block py-3 text-lg uppercase">{l.label}</Link>
                    ))}
                </div>
            )}
        </header>
    )
}
