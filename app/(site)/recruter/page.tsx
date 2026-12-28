import type { Metadata } from "next";
import Link from "next/link";
import Entete from "@/components/site/Entete";
import PublierOffre from "@/components/site/PublierOffre";
import { VILLES } from "@/lib/offres";

export const metadata: Metadata = {
    title: "Recruter un professionnel de santé au Togo",
    description: "Hôpitaux, cliniques, pharmacies et laboratoires : publiez votre offre d’emploi sur DocEmploi.",
    alternates: { canonical: "/recruter" },
};

export default async function Recruter({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
    const p = await searchParams;
    const lire = (c: string) => (typeof p[c] === "string" ? (p[c] as string) : undefined);
    const ville = lire("ville");
    return (
        <>
            <Entete titre="Trouvez la bonne personne pour votre équipe">
                <p>Vous décrivez le poste, nous relisons l’annonce et nous la publions. Les candidats vous contactent directement.</p>
                <div className="actions" style={{ marginTop: 32 }}><Link href="#formulaire" className="btn btn-blanc" data-magnetic>Publier une offre</Link></div>
            </Entete>
            <section className="bloc" aria-labelledby="titre-recruter">
                <div className="cadre">
                    <h2 id="titre-recruter" className="titre" data-split>De votre besoin à la première candidature</h2>
                    <ol className="trois" data-stagger>
                        <li><h3>Décrivez le poste</h3><p>Remplissez le formulaire ci-dessous. Aucun compte à créer.</p></li>
                        <li><h3>Nous relisons</h3><p>Nous vérifions l’annonce et nous vous écrivons s’il manque une information.</p></li>
                        <li><h3>Les candidats vous écrivent</h3><p>Ils utilisent l’email ou le numéro que vous avez choisi. Rien ne passe par nous.</p></li>
                    </ol>
                </div>
            </section>
            <section id="formulaire" className="bloc bloc-pale" aria-labelledby="titre-formulaire">
                <div className="cadre">
                    <h2 id="titre-formulaire" className="titre" data-split>Votre offre</h2>
                    <PublierOffre poste={lire("poste")} specialite={lire("specialite")} ville={ville && VILLES.includes(ville) ? ville : undefined} />
                </div>
            </section>
        </>
    );
}
