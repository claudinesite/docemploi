import type { Metadata } from 'next'
import { cache } from 'react'
import Link from 'next/link'
import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import { ArrowLeft, Briefcase, Building2, CalendarDays, Contact, MapPin, Stethoscope } from 'lucide-react'
import ShareButtons from '@/components/ShareButtons'
import { offreExemple } from '@/lib/exemples'
import { createClient } from '@/utils/supabase/server'

type Props = { params: Promise<{ slug: string }> }

const lireOffre = cache(async (slug: string) => {
    const exemple = offreExemple(slug)
    if (exemple) return { ...exemple, exemple: true }
    const supabase = await createClient()
    const { data } = await supabase.from('jobs').select('*, categories(nom)').eq('slug', slug).eq('est_publie', true).maybeSingle()
    return data && { ...data, exemple: false }
})

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const job = await lireOffre((await params).slug)
    if (!job) return { title: 'Offre introuvable | DocEmploi' }
    const title = `${job.titre} à ${job.ville_togolaise} | DocEmploi`
    const description = `${job.nom_etablissement}, ${job.type_contrat}. Voir l’offre sur DocEmploi.`
    return { title, description, robots: job.exemple ? { index: false } : undefined, openGraph: { title, description } }
}

const date = (iso: string) => new Date(iso).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

export default async function JobDetailsPage({ params }: Props) {
    const { slug } = await params
    const job = await lireOffre(slug)
    if (!job) notFound()

    const host = (await headers()).get('host')
    const url = `${host?.includes('localhost') ? 'http' : 'https'}://${host}/emploi/${slug}`

    const details = [
        { icone: Building2, nom: 'Établissement', valeur: job.nom_etablissement },
        { icone: MapPin, nom: 'Ville', valeur: job.ville_togolaise },
        { icone: Briefcase, nom: 'Type de contrat', valeur: job.type_contrat },
        { icone: Stethoscope, nom: 'Spécialité', valeur: job.categories?.nom },
        { icone: CalendarDays, nom: 'Date limite', valeur: job.date_limite_candidature && date(job.date_limite_candidature) },
        { icone: Contact, nom: 'Contact de l’établissement', valeur: job.contact_postulation },
    ].filter((d) => d.valeur)

    return (
        <div className="min-h-screen bg-[#EEF4FC] pb-16">
            <section className="bg-[#124EA6] pt-18 text-white md:pt-20">
                <div className="mx-auto max-w-[1200px] px-5 pb-10 pt-8 md:px-10 md:pb-14 md:pt-12">
                    <Link href="/#offres" className="inline-flex items-center gap-2 py-2 text-[15px] text-white/90 hover:text-white"><ArrowLeft size={18} aria-hidden="true" />Toutes les offres</Link>
                    <h1 className="mt-4 max-w-[24ch] text-[34px] font-bold leading-[1.1] text-balance [overflow-wrap:anywhere] md:text-[41.4px]">{job.titre}</h1>
                    <p className="mt-4 text-lg text-white/90">{job.nom_etablissement}, {job.ville_togolaise}</p>
                    {job.created_at && <p className="mt-1 text-lg italic text-white/90">Publiée le {date(job.created_at)}</p>}
                    {job.exemple && <p className="mt-5 inline-block rounded-lg border border-white/70 px-4 py-2.5 text-lg italic leading-6">Ceci est un exemple. <strong className="font-bold">Ce poste n’existe pas.</strong></p>}
                </div>
            </section>

            <div className="mx-auto mt-8 grid max-w-[1200px] items-start gap-5 px-5 md:px-10 lg:grid-cols-[minmax(0,1fr)_350px]">
                <section className="rounded-2xl bg-white p-6 md:p-10">
                    <h2 className="mb-5 text-[30px] font-bold leading-[1.1] text-[#0A1E3F]">Description du poste</h2>
                    <div className="prose prose-slate text-lg leading-[1.43] max-w-none prose-headings:text-[#0A1E3F] prose-h3:text-lg prose-h3:font-bold prose-a:text-[#124EA6] prose-li:marker:text-[#124EA6]" dangerouslySetInnerHTML={{ __html: job.description }} />
                </section>
                <aside className="space-y-5 lg:sticky lg:top-26">
                    <div className="rounded-2xl bg-white p-6">
                        <h2 className="mb-5 text-lg font-bold leading-[1.1] text-[#0A1E3F]">Détails de l’offre</h2>
                        <dl className="space-y-4">
                            {details.map((d) => (
                                <div key={d.nom} className="relative min-h-11 pl-14">
                                    <dt className="text-[15px] leading-5 text-slate-600"><span className="absolute left-0 top-0 flex h-11 w-11 items-center justify-center rounded-xl bg-[#E8F0FC] text-[#124EA6]"><d.icone size={20} aria-hidden="true" /></span>{d.nom}</dt>
                                    <dd className="text-lg font-bold leading-6 text-[#0A1E3F] [overflow-wrap:anywhere]">{d.valeur}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                    <div className="rounded-2xl bg-white p-6">
                        <h2 className="mb-4 text-lg font-bold leading-[1.1] text-[#0A1E3F]">Partager l’offre</h2>
                        <ShareButtons url={url} title={job.exemple ? `Exemple : ${job.titre}` : job.titre} />
                    </div>
                </aside>
            </div>
        </div>
    )
}
