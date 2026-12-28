"use client"

import { useRouter, useSearchParams } from "next/navigation"
import { useTransition, type FormEvent } from "react"
import { MapPin, Search, SlidersHorizontal } from "lucide-react"

/** Toute la recherche vit dans l’adresse de la page : une liste filtrée peut donc être partagée. */
function useRecherche() {
    const params = useSearchParams()
    const router = useRouter()
    const [enCours, demarrer] = useTransition()
    const modifier = (changer: (p: URLSearchParams) => void) => {
        const p = new URLSearchParams(params)
        changer(p)
        p.delete("page")
        demarrer(() => router.replace(p.size ? `/?${p}` : "/", { scroll: false }))
    }
    return { params, modifier, enCours }
}

export function BarreRecherche({ villes }: { villes: string[] }) {
    const { params, modifier } = useRecherche()
    const envoyer = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        const donnees = new FormData(e.currentTarget)
        modifier((p) => ["q", "ville"].forEach((cle) => {
            const v = String(donnees.get(cle) ?? "").trim()
            if (v) p.set(cle, v)
            else p.delete(cle)
        }))
        document.getElementById("offres")?.scrollIntoView()
    }
    return (
        <form key={`${params.get("q")}|${params.get("ville")}`} onSubmit={envoyer} role="search"
            className="grid rounded-xl bg-white p-2 text-[#0A1E3F] shadow-xl shadow-[#0A1E3F]/20 md:grid-cols-[1.3fr_1fr_auto] md:items-center">
            <label className="flex h-14 items-center gap-3 rounded-lg px-5 focus-within:ring-2 focus-within:ring-[#124EA6]">
                <Search size={21} className="shrink-0 text-[#124EA6]" aria-hidden="true" />
                <span className="sr-only">Poste ou établissement</span>
                <input name="q" defaultValue={params.get("q") ?? ""} placeholder="Poste ou établissement" className="w-full bg-transparent text-base outline-none md:text-sm placeholder:text-slate-500" />
            </label>
            <label className="flex h-14 items-center gap-3 rounded-lg px-5 focus-within:ring-2 focus-within:ring-[#124EA6]">
                <MapPin size={21} className="shrink-0 text-[#124EA6]" aria-hidden="true" />
                <span className="sr-only">Ville</span>
                <select name="ville" defaultValue={params.get("ville") ?? ""} className="w-full cursor-pointer bg-transparent text-base outline-none md:text-sm">
                    <option value="">Toutes les villes</option>
                    {villes.map((v) => <option key={v}>{v}</option>)}
                </select>
            </label>
            <button type="submit" className="mt-1 h-14 rounded-lg bg-[#124EA6] px-9 text-[15px] font-semibold text-white transition-colors hover:bg-[#0A1E3F] md:mt-0">Rechercher</button>
        </form>
    )
}

export type Groupe = { cle: string; titre: string; options: { valeur: string; nom: string; nombre: number }[] }

// Au-delà de 10 choix, la liste défile dans son propre cadre.
const VISIBLES = 10

export function Filtres({ groupes, compteurs }: { groupes: Groupe[]; compteurs: boolean }) {
    const { params, modifier, enCours } = useRecherche()
    const actifs = groupes.reduce((n, g) => n + params.getAll(g.cle).length, 0)

    const listes = (
        <div className="space-y-8" aria-busy={enCours}>
            {groupes.map((g) => (
                <fieldset key={g.cle}>
                    <legend className="mb-3 text-lg font-bold leading-[1.1] text-[#0A1E3F]">{g.titre}{g.options.length > VISIBLES && <span className="font-normal text-slate-600"> ({g.options.length})</span>}</legend>
                    <div className={g.options.length > VISIBLES ? "liste-defilante" : undefined}>
                    {g.options.map((o) => (
                        <label key={o.valeur} className="flex cursor-pointer items-center gap-3 py-1.5 text-[15px] leading-[22.5px] text-slate-700 hover:text-[#124EA6]">
                            <input type="checkbox" className="h-[18px] w-[18px] shrink-0 cursor-pointer accent-[#124EA6]"
                                checked={params.getAll(g.cle).includes(o.valeur)}
                                onChange={(e) => {
                                    const coche = e.target.checked
                                    modifier((p) => (coche ? p.append(g.cle, o.valeur) : p.delete(g.cle, o.valeur)))
                                }} />
                            <span className="flex-1">{o.nom}</span>
                            {compteurs && <span className="text-sm text-slate-600">{o.nombre}</span>}
                        </label>
                    ))}
                    </div>
                </fieldset>
            ))}
        </div>
    )
    const effacer = actifs > 0 && (
        <button type="button" onClick={() => modifier((p) => groupes.forEach((g) => p.delete(g.cle)))} className="text-sm font-bold text-[#124EA6] underline underline-offset-4">Tout effacer</button>
    )

    return (
        <>
            <aside aria-label="Filtres" className="hidden lg:block">
                <div className="mb-6 flex h-7 items-center justify-between"><h2 className="text-lg font-bold text-[#0A1E3F]">Filtres</h2>{effacer}</div>
                {listes}
            </aside>
            <details className="rounded-2xl bg-white lg:hidden">
                <summary className="flex cursor-pointer list-none items-center gap-3 p-4 text-lg font-bold text-[#0A1E3F] [&::-webkit-details-marker]:hidden">
                    <SlidersHorizontal size={19} className="text-[#124EA6]" aria-hidden="true" />Filtrer les offres{actifs > 0 && ` (${actifs})`}
                </summary>
                <div className="border-t border-slate-200 p-5">{effacer && <div className="mb-5">{effacer}</div>}{listes}</div>
            </details>
        </>
    )
}

export function Tri() {
    const { params, modifier } = useRecherche()
    return (
        <label className="flex items-center rounded-lg border border-[#124EA6]/40 bg-white px-5 focus-within:ring-2 focus-within:ring-[#124EA6]">
            <span className="sr-only">Trier les offres</span>
            <select value={params.get("tri") ?? ""} className="h-12 cursor-pointer bg-transparent text-[15px] text-[#0A1E3F] outline-none"
                onChange={(e) => { const v = e.target.value; modifier((p) => (v ? p.set("tri", v) : p.delete("tri"))) }}>
                <option value="">Plus récentes</option>
                <option value="limite">Date limite proche</option>
            </select>
        </label>
    )
}
