import type { Metadata } from 'next'
import Link from 'next/link'
import { MapPin, Search, Share2, Stethoscope } from 'lucide-react'
import Entete from '@/components/Entete'

export const metadata: Metadata = {
    title: 'À propos | DocEmploi',
    description: 'DocEmploi rassemble les offres d’emploi de la santé au Togo au même endroit.',
}

const POINTS = [
    { icone: Stethoscope, titre: 'Seulement la santé', texte: 'Toutes les offres concernent le secteur médical.' },
    { icone: MapPin, titre: 'Partout au Togo', texte: 'De Lomé à Dapaong, vous choisissez votre ville.' },
    { icone: Search, titre: 'Facile à consulter', texte: 'Vous filtrez par spécialité et par type de contrat, sans créer de compte.' },
    { icone: Share2, titre: 'Facile à partager', texte: 'Vous envoyez une offre à un collègue en un clic.' },
]

export default function AProposPage() {
    return (
        <div className="min-h-screen bg-[#EEF4FC]">
            <Entete texte="DocEmploi est né d’une volonté simple : faciliter le recrutement médical au Togo pour améliorer la qualité des soins.">
                L’emploi de la <strong className="font-bold">santé au Togo</strong>, au même endroit
            </Entete>

            <div className="mx-auto grid max-w-[1440px] items-start gap-4 px-5 py-9 md:px-10 md:py-12 lg:grid-cols-2">
                <section className="rounded-2xl bg-white p-6 md:p-10 lg:h-full">
                    <h2 className="text-[30px] font-bold leading-[1.1] text-[#0A1E3F]">Pourquoi nous avons créé DocEmploi</h2>
                    <div className="mt-5 max-w-[62ch] space-y-4 text-lg leading-[1.43] text-slate-600">
                        <p>Au Togo, les offres d’emploi de la santé sont souvent dispersées et peu visibles. Les professionnels passent à côté de postes qui leur correspondent.</p>
                        <p>DocEmploi rassemble ces offres dans une interface simple, rapide et accessible à tous.</p>
                        <p>Chaque offre est publiée par notre équipe. Vous y trouvez le poste, l’établissement, la ville, le contrat et le contact.</p>
                    </div>
                    <Link href="/" className="mt-7 inline-flex h-12 items-center rounded-lg bg-[#124EA6] px-7 text-[15px] font-semibold text-white transition-colors hover:bg-[#0A1E3F]">Voir les offres</Link>
                </section>

                <ul className="grid gap-4 sm:grid-cols-2 lg:h-full">
                    {POINTS.map((p) => (
                        <li key={p.titre} className="rounded-2xl bg-white p-6">
                            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E8F0FC] text-[#124EA6]"><p.icone size={22} aria-hidden="true" /></span>
                            <h2 className="mt-4 text-lg font-bold leading-[1.3] text-[#0A1E3F]">{p.titre}</h2>
                            <p className="mt-1 text-lg leading-[1.43] text-slate-600">{p.texte}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}
