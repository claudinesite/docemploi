import Link from "next/link"
import { Building2, Clock, MapPin } from "lucide-react"

export type Offre = {
    id: string; slug: string; titre: string; etablissement: string; ville: string; contrat: string
    categorie: string | null; description: string; publiee: string; limite: string | null; exemple?: boolean
}

export default function CarteOffre({ offre: o }: { offre: Offre }) {
    return (
        <article className="group relative flex h-full flex-col rounded-2xl bg-white p-6 transition-shadow has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-[#124EA6] hover:shadow-[0_18px_40px_-18px_rgba(18,78,166,0.45)]">
            <div className="flex items-start gap-3.5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E8F0FC] text-[#124EA6]"><Building2 size={22} aria-hidden="true" /></span>
                <div className="min-w-0">
                    <h3 className="text-lg font-bold leading-snug text-[#0A1E3F] [overflow-wrap:anywhere] group-hover:text-[#124EA6]">
                        {o.exemple ? o.titre : <Link href={`/emploi/${o.slug}`} className="outline-none after:absolute after:inset-0 after:rounded-2xl">{o.titre}</Link>}
                    </h3>
                    <p className="text-sm font-medium text-slate-600">{o.etablissement}</p>
                </div>
            </div>
            <ul className="mt-4 flex flex-wrap gap-2 text-sm font-semibold">
                {o.exemple && <li className="rounded-lg border border-[#124EA6] px-2.5 py-1 text-[#124EA6]">Exemple</li>}
                <li className="rounded-lg bg-[#124EA6] px-2.5 py-1 text-white">{o.contrat}</li>
                {o.categorie && <li className="rounded-lg bg-[#E8F0FC] px-2.5 py-1 text-[#124EA6]">{o.categorie}</li>}
            </ul>
            <p className="mb-5 mt-4 line-clamp-2 text-[15px] leading-relaxed text-slate-600">{o.description}</p>
            <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-slate-200 pt-4">
                <span className="flex items-center gap-1.5 font-bold text-[#0A1E3F]"><MapPin size={17} className="text-[#124EA6]" aria-hidden="true" />{o.ville}</span>
                <span className="flex items-center gap-1.5 text-sm text-slate-600"><Clock size={15} aria-hidden="true" />{o.publiee}</span>
            </div>
        </article>
    )
}
