import type { Metadata } from "next";
import { cache } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import CarteOffre from "@/components/site/CarteOffre";
import Entete from "@/components/site/Entete";
import Partage from "@/components/site/Partage";
import { SERVICES, correspond } from "@/lib/offres";
import { aujourdhui, dateLongue, getOffres, ilYA, texteBrut } from "@/lib/offres-serveur";
import { SITE_URL } from "@/lib/site";
import { createClient } from "@/utils/supabase/server";

type Props = { params: Promise<{ slug: string }> };

const lireOffre = cache(async (slug: string) => {
    const supabase = await createClient();
    const { data } = await supabase.from("jobs").select("*, categories(nom)").eq("slug", slug).eq("est_publie", true).maybeSingle();
    return data;
});

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const job = await lireOffre(slug);
    if (!job) return { title: "Offre introuvable" };
    const title = `${job.titre}, ${job.ville_togolaise}`;
    const description = `${job.nom_etablissement} recrute en ${job.type_contrat}. ${texteBrut(job.description).slice(0, 120)}`;
    return { title, description, alternates: { canonical: `/emploi/${slug}` }, openGraph: { title, description, url: `/emploi/${slug}` } };
}

/** Un contact peut être un email ou un numéro togolais (8 chiffres). */
function moyens(contact: string, titre: string) {
    const c = contact.trim();
    const objet = `Candidature : ${titre}`;
    if (c.includes("@")) return [{ nom: "Postuler par email", href: `mailto:${c}?subject=${encodeURIComponent(objet)}` }];
    const chiffres = c.replace(/\D/g, "").replace(/^00/, "");
    if (chiffres.length < 8) return [];
    const numero = chiffres.length === 8 ? `228${chiffres}` : chiffres;
    return [
        { nom: "Postuler par téléphone", href: `tel:+${numero}` },
        { nom: "Écrire sur WhatsApp", href: `https://wa.me/${numero}?text=${encodeURIComponent(`Bonjour, je vous contacte pour le poste « ${titre} » vu sur DocEmploi.`)}` },
    ];
}

const TYPES: Record<string, string> = { CDI: "FULL_TIME", CDD: "TEMPORARY", Stage: "INTERN", Garde: "PER_DIEM" };

export default async function Emploi({ params }: Props) {
    const { slug } = await params;
    const job = await lireOffre(slug);
    if (!job) notFound();

    const fermee = !!job.date_limite_candidature && job.date_limite_candidature < aujourdhui();
    const contacts = moyens(job.contact_postulation, job.titre);
    const url = `${SITE_URL}/emploi/${slug}`;
    const { offres } = await getOffres();
    const moi = offres.find((o) => o.id === job.id);
    const service = moi && SERVICES.find((s) => correspond(moi, s.slug));
    const proches = offres.filter((o) => o.id !== job.id && (o.ville === job.ville_togolaise || (service && correspond(o, service.slug)))).slice(0, 2);

    const donnees = {
        "@context": "https://schema.org", "@type": "JobPosting",
        title: job.titre, description: job.description, datePosted: job.created_at,
        ...(job.date_limite_candidature && { validThrough: `${job.date_limite_candidature}T23:59:59Z` }),
        employmentType: TYPES[job.type_contrat] ?? "OTHER",
        hiringOrganization: { "@type": "Organization", name: job.nom_etablissement },
        jobLocation: { "@type": "Place", address: { "@type": "PostalAddress", addressLocality: job.ville_togolaise, addressCountry: "TG" } },
    };

    return (
        <>
            {!fermee && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(donnees).replace(/</g, "\\u003c") }} />}
            <Entete long titre={job.titre} avant={<Link href="/offres" className="retour">Toutes les offres</Link>}>
                <p>{job.nom_etablissement}</p>
                <ul className="detail-faits">
                    <li>{job.ville_togolaise}</li>
                    <li>{job.type_contrat}</li>
                    <li>Publiée {ilYA(job.created_at)}</li>
                </ul>
            </Entete>

            <section className="bloc" style={{ paddingTop: "clamp(40px, 5vw, 80px)" }}>
                <div className="cadre detail">
                    <div className="texte" dangerouslySetInnerHTML={{ __html: job.description }} />
                    <aside className="postuler" id="postuler">
                        <h2>{fermee ? "Les candidatures sont closes" : "Postuler à ce poste"}</h2>
                        <p>
                            {job.date_limite_candidature
                                ? `${fermee ? "La date limite était le" : "Vous avez jusqu’au"} ${dateLongue(job.date_limite_candidature)}.`
                                : "L’établissement n’a pas fixé de date limite."}
                        </p>
                        {fermee
                            ? <Link href="/offres" className="btn btn-bleu">Voir les offres ouvertes</Link>
                            : <>
                                {contacts.map((c, i) => <a key={c.nom} href={c.href} className={`btn ${i ? "btn-contour" : "btn-bleu"}`}>{c.nom}</a>)}
                                <p className="champ-aide">Contact de l’établissement&nbsp;: <span className="postuler-contact">{job.contact_postulation}</span></p>
                            </>}
                        <Partage url={url} titre={`${job.titre}, ${job.nom_etablissement}`} />
                    </aside>
                </div>
            </section>

            {proches.length > 0 && (
                <section className="bloc bloc-pale" style={{ paddingBlock: "clamp(56px, 7vw, 110px)" }}>
                    <div className="cadre">
                        <h2 className="titre" data-split>D’autres postes pour vous</h2>
                        <div className="offres-cartes">{proches.map((o) => <CarteOffre key={o.id} offre={o} />)}</div>
                    </div>
                </section>
            )}
            {!fermee && contacts[0] && <div className="barre-mobile"><a href={contacts[0].href} className="btn btn-bleu">{contacts[0].nom}</a></div>}
        </>
    );
}
