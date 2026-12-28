import type { Metadata } from "next";
import Link from "next/link";
import Entete from "@/components/site/Entete";
import FormulaireContact from "@/components/site/FormulaireContact";
import { EMAIL } from "@/lib/site";

export const metadata: Metadata = {
    title: "Contact",
    description: "Une question sur une offre, un recrutement ou un partenariat ? Écrivez à l’équipe DocEmploi.",
    alternates: { canonical: "/contact" },
};

const FAQ = [
    { q: "DocEmploi est-il gratuit pour les candidats ?", r: "Oui. Consulter les offres, créer une alerte et contacter un établissement ne coûte rien." },
    { q: "Comment postuler ?", r: "Ouvrez l’offre et utilisez le bouton Postuler. Vous contactez l’établissement par email ou par téléphone." },
    { q: "Comment publier une offre ?", r: "Remplissez le formulaire de la page Recruter. Nous relisons l’annonce avant de la mettre en ligne." },
    { q: "Pourquoi certaines annonces portent-elles la mention Exemple ?", r: "Quand aucun poste n’est ouvert, nous montrons à quoi ressemble une annonce. Ces exemples ne sont pas de vrais postes." },
];

export default function Contact() {
    return (
        <>
            <Entete titre="Parlons-en" />
            <section className="bloc">
                <div className="cadre moitie moitie-haut">
                    <div>
                        <h2 className="titre" data-split>Écrivez-nous</h2>
                        <div className="texte">
                            <p>Nous lisons les messages du lundi au vendredi, de 8&nbsp;h à 18&nbsp;h, heure de Lomé.</p>
                            <p><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
                            <p>Pour publier une offre, passez plutôt par le <Link href="/recruter#formulaire">formulaire de recrutement</Link>.</p>
                        </div>
                    </div>
                    <FormulaireContact />
                </div>
            </section>
            <section className="bloc bloc-pale">
                <div className="cadre moitie moitie-haut">
                    <h2 className="titre" data-split>Questions fréquentes</h2>
                    <div className="faq">{FAQ.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.r}</p></details>)}</div>
                </div>
            </section>
        </>
    );
}
