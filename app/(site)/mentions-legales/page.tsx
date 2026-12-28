import type { Metadata } from "next";
import Entete from "@/components/site/Entete";
import { EMAIL } from "@/lib/site";

export const metadata: Metadata = { title: "Mentions légales", robots: { index: false } };

// Les passages surlignés (<mark>) sont à compléter avant la mise en ligne.
export default function MentionsLegales() {
    return (
        <>
            <Entete long titre="Mentions légales" />
            <section className="bloc"><div className="cadre"><div className="texte">
                <h2>Éditeur du site</h2>
                <p>DocEmploi est édité par <mark>nom de la personne ou de la société</mark>, <mark>adresse</mark>, Togo.</p>
                <p>Responsable de la publication&nbsp;: <mark>nom et prénom</mark>. Contact&nbsp;: <a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
                <p>Numéro d’immatriculation&nbsp;: <mark>à compléter si l’activité est enregistrée</mark></p>
                <h2>Hébergement</h2>
                <p>Le site est hébergé par <mark>nom et adresse de l’hébergeur</mark>.</p>
                <h2>Annonces</h2>
                <p>Les annonces sont rédigées par les établissements qui recrutent. Ils sont responsables de leur contenu. Pour signaler une annonce, écrivez à <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>
            </div></div></section>
        </>
    );
}
