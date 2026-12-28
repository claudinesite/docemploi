"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

export default function Footer() {
    const pathname = usePathname()
    if (pathname?.startsWith("/admin")) return null

    return (
        <footer className="bg-white text-[#0A1E3F]">
            <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-5 py-10 md:flex-row md:items-center md:justify-between md:px-10">
                <div>
                    <p className="text-lg font-extrabold tracking-tight text-[#124EA6]">DocEmploi</p>
                    <p className="text-sm text-slate-600">© {new Date().getFullYear()} DocEmploi. Site créé par <a href="https://claudiadev.vercel.app/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-[#124EA6]">claudiadev</a></p>
                </div>
                <nav aria-label="Pied de page" className="flex flex-wrap gap-x-8 gap-y-3 font-semibold">
                    <Link href="/" className="hover:text-[#124EA6]">Offres d’emploi</Link>
                    <Link href="/a-propos" className="hover:text-[#124EA6]">À propos</Link>
                    <Link href="/contact" className="hover:text-[#124EA6]">Contact</Link>
                    <a href="mailto:docemplois@gmail.com" className="hover:text-[#124EA6]">docemplois@gmail.com</a>
                </nav>
            </div>
        </footer>
    )
}
