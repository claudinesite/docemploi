import type { Metadata } from "next";
import Entete from "@/components/site/Entete";
import { EMAIL } from "@/lib/site";

export const metadata: Metadata = { title: "Mentions légales", robots: { index: false } };

// À compléter : nom et adresse de l’éditeur, responsable de la publication, hébergeur.
export default function MentionsLegales() {
    return (
        <>
            <Entete long titre="Mentions légales" />
            <section className="bloc"><div className="cadre"><div className="texte">
                <h2>Éditeur du site</h2>
                <p>DocEmploi, Lomé, Togo. Contact&nbsp;: <a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
                <h2>Annonces</h2>
                <p>Les annonces sont rédigées par les établissements qui recrutent. Ils sont responsables de leur contenu. Pour signaler une annonce, écrivez à <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>
            </div></div></section>
        </>
    );
}
