import Image from 'next/image'
import Link from 'next/link'
import { getCategories, getJobs } from './actions/jobs'
import CarteOffre, { type Offre } from '@/components/CarteOffre'
import { BarreRecherche, Filtres, Tri, type Groupe } from '@/components/SearchFilters'

// Mêmes listes que le formulaire de l’administrateur (app/admin/offres/nouvelle).
const VILLES = ['Lomé', 'Kara', 'Sokodé', 'Atakpamé', 'Kpalimé', 'Dapaong']
const CONTRATS = ['CDI', 'CDD', 'Stage', 'Garde']
const PAR_PAGE = 12

// Montrés uniquement quand aucune offre n’est publiée.
const exemple = (id: string, titre: string, etablissement: string, ville: string, contrat: string, categorie: string, description: string): Offre =>
    ({ id, slug: '', titre, etablissement: `${etablissement} (exemple)`, ville, contrat, categorie, description, publiee: 'Date de publication', limite: null, exemple: true })
const EXEMPLES = [
    exemple('e1', 'Médecin généraliste', 'Clinique', 'Lomé', 'CDI', 'Médecine', 'Consultations de médecine générale et suivi des patients hospitalisés.'),
    exemple('e2', 'Sage-femme de nuit', 'Maternité', 'Kara', 'Garde', 'Sage-femme', 'Suivi du travail, accouchements et soins au nouveau-né.'),
    exemple('e3', 'Infirmier en pédiatrie', 'Centre de santé', 'Sokodé', 'CDD', 'Infirmerie', 'Soins infirmiers en service de pédiatrie et accueil des familles.'),
    exemple('e4', 'Pharmacien d’officine', 'Pharmacie', 'Kpalimé', 'CDI', 'Pharmacie', 'Délivrance des ordonnances et conseil aux patients.'),
    exemple('e5', 'Technicien de laboratoire', 'Laboratoire', 'Lomé', 'CDD', 'Laboratoire', 'Prélèvements, analyses et contrôle qualité des résultats.'),
    exemple('e6', 'Kinésithérapeute', 'Hôpital', 'Atakpamé', 'Stage', 'Physiatrie', 'Rééducation des patients après une opération ou un accident.'),
]

const normaliser = (t: string) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
const texteBrut = (html: string) => html.replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim()

function ilYA(iso: string) {
    const jours = Math.floor((Date.now() - new Date(iso).getTime()) / 86_400_000)
    if (jours <= 0) return 'Aujourd’hui'
    if (jours === 1) return 'Hier'
    return jours < 30 ? `Il y a ${jours} jours` : `Il y a ${Math.floor(jours / 30)} mois`
}

export default async function Home({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
    const params = await searchParams
    const liste = (cle: string) => [params[cle] ?? []].flat().filter(Boolean)
    const [jobs, categories] = await Promise.all([getJobs(), getCategories()])

    const offres: Offre[] = jobs.map((j) => ({
        id: j.id, slug: j.slug, titre: j.titre, etablissement: j.nom_etablissement, ville: j.ville_togolaise, contrat: j.type_contrat,
        categorie: j.categories?.nom ?? null, description: texteBrut(j.description ?? '').slice(0, 180),
        publiee: ilYA(j.created_at), limite: j.date_limite_candidature,
    }))

    const mots = normaliser(liste('q')[0] ?? '').split(/\s+/).filter(Boolean)
    const ville = liste('ville')[0]
    const dans = (cle: string, valeur: string | null) => liste(cle).length === 0 || liste(cle).includes(valeur ?? '')
    const vide = offres.length === 0
    const trouvees = (vide ? EXEMPLES : offres).filter((o) => {
        const texte = normaliser(`${o.titre} ${o.etablissement} ${o.categorie} ${o.description}`)
        return mots.every((m) => texte.includes(m)) && (!ville || o.ville === ville) && dans('contrat', o.contrat) && dans('categorie', o.categorie)
    })
    if (liste('tri')[0] === 'limite') trouvees.sort((a, b) => (a.limite ?? '9999').localeCompare(b.limite ?? '9999'))

    const pages = Math.max(1, Math.ceil(trouvees.length / PAR_PAGE))
    const page = Math.min(pages, Math.max(1, Math.floor(Number(liste('page')[0])) || 1))
    const lienPage = (n: number) => {
        const p = new URLSearchParams()
        for (const cle of ['q', 'ville', 'contrat', 'categorie', 'tri']) liste(cle).forEach((v) => p.append(cle, v))
        p.set('page', String(n))
        return `/?${p}#offres`
    }

    const visibles = trouvees.slice((page - 1) * PAR_PAGE, page * PAR_PAGE)
    // L’administrateur peut saisir une autre ville ou un quartier : on l’ajoute à la liste.
    const villes = [...new Set([...VILLES, ...offres.map((o) => o.ville)])]
    const compter = (test: (o: Offre) => boolean) => (vide ? EXEMPLES : offres).filter(test).length
    const groupes: Groupe[] = [
        { cle: 'categorie', titre: 'Spécialité', options: categories.map((c) => ({ valeur: c.nom, nom: c.nom, nombre: compter((o) => o.categorie === c.nom) })).sort((a, b) => b.nombre - a.nombre || a.nom.localeCompare(b.nom, 'fr')) },
        { cle: 'contrat', titre: 'Type de contrat', options: CONTRATS.map((c) => ({ valeur: c, nom: c, nombre: compter((o) => o.contrat === c) })) },
    ].filter((g) => g.options.length > 0)

    return (
        <div className="min-h-screen bg-[#EEF4FC]">
            <section className="relative overflow-clip bg-[#124EA6] pt-18 text-white md:pt-20">
                <div className="relative mx-auto max-w-[1440px] px-5 pb-8 pt-8 md:px-10 md:pb-10 md:pt-14">
                    <div className="absolute bottom-0 right-[4%] hidden h-[300px] w-[360px] origin-bottom-right md:block md:scale-75 lg:scale-100">
                        <span aria-hidden="true" className="absolute left-1/2 top-2 h-[340px] w-[122px] -translate-x-1/2 rounded-[28px] bg-[#2F6FD0]" />
                        <span aria-hidden="true" className="absolute left-0 top-[112px] h-[122px] w-full rounded-[28px] bg-[#2F6FD0]" />
                        <Image src="/images/soignante.webp" alt="Une soignante souriante avec un stéthoscope" width={1256} height={1288} priority sizes="300px" className="absolute bottom-0 right-8 h-auto w-[292px]" />
                    </div>
                    <h1 className="relative max-w-[15ch] text-[2.1rem] font-extrabold leading-[1.12] tracking-tight text-balance md:max-w-none md:text-4xl md:leading-[1.15] lg:text-5xl">Votre carrière médicale<br className="hidden md:block" /> commence ici</h1>
                    <div className="relative mt-6 md:mt-10"><BarreRecherche villes={villes} /></div>
                </div>
            </section>

            <section id="offres" className="mx-auto max-w-[1440px] scroll-mt-20 px-5 py-9 md:px-10 md:py-12">
                <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h2 className="text-3xl font-extrabold tracking-tight text-[#0A1E3F]">Dernières offres</h2>
                        <p role="status" className="mt-1 text-slate-600">
                            {vide ? 'Aucun poste ouvert aujourd’hui. Voici des exemples d’annonces.' : `${trouvees.length} ${trouvees.length > 1 ? 'postes trouvés' : 'poste trouvé'}${ville ? ` à ${ville}` : ''}`}
                        </p>
                    </div>
                    <Tri />
                </div>

                <div className="grid items-start gap-6 lg:grid-cols-[230px_minmax(0,1fr)] lg:gap-10">
                    <Filtres groupes={groupes} compteurs={!vide} />
                    <div>
                        {visibles.length > 0 ? (
                            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{visibles.map((o) => <CarteOffre key={o.id} offre={o} />)}</div>
                        ) : (
                            <div className="rounded-2xl bg-white p-10 text-center">
                                <h3 className="text-xl font-bold text-[#0A1E3F]">Aucun poste pour cette recherche</h3>
                                <p className="mb-6 mt-2 text-slate-600">Essayez une autre ville ou une autre spécialité.</p>
                                <Link href="/" className="inline-flex h-12 items-center rounded-full bg-[#124EA6] px-7 font-bold text-white hover:bg-[#0A1E3F]">Voir toutes les offres</Link>
                            </div>
                        )}
                        {!vide && pages > 1 && (
                            <nav aria-label="Pages d’offres" className="mt-8 flex flex-wrap justify-center gap-2">
                                {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
                                    <Link key={n} href={lienPage(n)} aria-label={`Page ${n}`} aria-current={n === page ? 'page' : undefined} className="flex h-11 w-11 items-center justify-center rounded-full bg-white font-bold text-[#124EA6] hover:bg-[#D6E4FA] aria-[current=page]:bg-[#124EA6] aria-[current=page]:text-white">{n}</Link>
                                ))}
                            </nav>
                        )}
                    </div>
                </div>
            </section>
        </div>
    )
}
