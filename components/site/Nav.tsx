"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Logo from "./Logo";

const LIENS = [
    { href: "/offres", nom: "Offres d’emploi" },
    { href: "/a-propos", nom: "À propos" },
    { href: "/contact", nom: "Contact" },
];

export default function Nav() {
    const chemin = usePathname();
    const [ouvert, setOuvert] = useState(false);
    const [colle, setColle] = useState(false);
    const bouton = useRef<HTMLButtonElement>(null);
    const menu = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const maj = () => setColle(window.scrollY > 40);
        maj();
        window.addEventListener("scroll", maj, { passive: true });
        return () => window.removeEventListener("scroll", maj);
    }, []);

    useEffect(() => {
        if (!ouvert) return;
        window.dispatchEvent(new CustomEvent("docemploi:pause", { detail: true }));
        document.body.style.overflow = "hidden";
        menu.current?.querySelector<HTMLElement>("a")?.focus();
        const touche = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                setOuvert(false);
                bouton.current?.focus();
            }
        };
        const large = window.matchMedia("(min-width: 960px)");
        const fermer = () => large.matches && setOuvert(false);
        window.addEventListener("keydown", touche);
        large.addEventListener("change", fermer);
        return () => {
            document.body.style.overflow = "";
            window.dispatchEvent(new CustomEvent("docemploi:pause", { detail: false }));
            window.removeEventListener("keydown", touche);
            large.removeEventListener("change", fermer);
        };
    }, [ouvert]);

    return (
        <header className="nav" data-colle={colle || undefined} data-ouvert={ouvert || undefined}>
            <div className="nav-barre">
                <Link href="/" aria-label="DocEmploi, accueil" onClick={() => setOuvert(false)}><Logo /></Link>
                <nav aria-label="Navigation principale" className="nav-liens">
                    {LIENS.map((l) => (
                        <Link key={l.href} href={l.href} aria-current={chemin.startsWith(l.href) ? "page" : undefined}>{l.nom}</Link>
                    ))}
                </nav>
                <Link href="/recruter#formulaire" className="btn btn-blanc btn-petit nav-action" data-magnetic>Publier une offre</Link>
                <button ref={bouton} type="button" className="nav-menu" aria-expanded={ouvert} aria-controls="menu-mobile" onClick={() => setOuvert((v) => !v)}>
                    {ouvert ? "Fermer" : "Menu"}
                </button>
            </div>
            <div ref={menu} id="menu-mobile" className="menu" inert={!ouvert}>
                {LIENS.map((l) => (
                    <Link key={l.href} href={l.href} onClick={() => setOuvert(false)} aria-current={chemin.startsWith(l.href) ? "page" : undefined}>{l.nom}</Link>
                ))}
                <Link href="/recruter#formulaire" className="btn btn-blanc" onClick={() => setOuvert(false)}>Publier une offre</Link>
            </div>
        </header>
    );
}
