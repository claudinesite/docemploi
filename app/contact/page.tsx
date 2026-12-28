import { Clock, Mail, Plus } from 'lucide-react'
import ContactForm from '@/components/ContactForm'
import Entete from '@/components/Entete'

const FAQ = [
    { q: 'Est-ce que DocEmploi est gratuit ?', r: 'Oui. Vous consultez et partagez les offres gratuitement, sans créer de compte.' },
    { q: 'Puis-je envoyer ma candidature sur le site ?', r: 'Non. DocEmploi présente les offres. Le contact de l’établissement est indiqué sur chaque offre.' },
    { q: 'Qui publie les offres ?', r: 'L’équipe DocEmploi. Si votre établissement recrute, écrivez-nous avec le formulaire.' },
]

const INFOS = [
    { icone: Mail, titre: 'Email', valeur: 'docemplois@gmail.com', href: 'mailto:docemplois@gmail.com' },
    { icone: Clock, titre: 'Horaires', valeur: 'Du lundi au vendredi, de 8\u00a0h à 18\u00a0h (GMT)' },
]

export default function ContactPage() {
    return (
        <div className="min-h-screen bg-[#EEF4FC]">
            <Entete texte="Une question sur une offre ou sur le site ? Notre équipe vous répond généralement sous 24 heures.">
                Besoin d’aide ? <strong className="font-bold">Écrivez-nous</strong>
            </Entete>

            <div className="mx-auto grid max-w-[1440px] items-start gap-4 px-5 py-9 md:px-10 md:py-12 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
                <section className="rounded-2xl bg-white p-6 md:p-10">
                    <h2 className="mb-6 text-[30px] font-bold leading-[1.1] text-[#0A1E3F]">Envoyer un message</h2>
                    <ContactForm />
                </section>

                <div className="grid gap-4">
                    <section className="rounded-2xl bg-white p-6">
                        <h2 className="mb-5 text-lg font-bold leading-[1.1] text-[#0A1E3F]">Nous joindre</h2>
                        <dl className="space-y-5">
                            {INFOS.map((i) => (
                                <div key={i.titre} className="relative min-h-11 pl-14">
                                    <dt className="text-[15px] leading-5 text-slate-600"><span className="absolute left-0 top-0 flex h-11 w-11 items-center justify-center rounded-xl bg-[#E8F0FC] text-[#124EA6]"><i.icone size={20} aria-hidden="true" /></span>{i.titre}</dt>
                                    <dd className="text-lg font-bold leading-6 text-[#0A1E3F] [overflow-wrap:anywhere]">{i.href ? <a href={i.href} className="hover:text-[#124EA6] hover:underline">{i.valeur}</a> : i.valeur}</dd>
                                </div>
                            ))}
                        </dl>
                    </section>

                    <section className="rounded-2xl bg-white p-6">
                        <h2 className="mb-2 text-lg font-bold leading-[1.1] text-[#0A1E3F]">Questions fréquentes</h2>
                        {FAQ.map((f) => (
                            <details key={f.q} className="group border-t border-slate-200 first-of-type:border-t-0">
                                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg leading-6 text-[#0A1E3F] hover:text-[#124EA6] [&::-webkit-details-marker]:hidden">
                                    {f.q}<Plus size={20} className="shrink-0 text-[#124EA6] transition-transform group-open:rotate-45" aria-hidden="true" />
                                </summary>
                                <p className="pb-5 text-lg leading-[1.43] text-slate-600">{f.r}</p>
                            </details>
                        ))}
                    </section>
                </div>
            </div>
        </div>
    )
}
