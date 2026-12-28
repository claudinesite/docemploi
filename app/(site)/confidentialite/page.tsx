import type { Metadata } from "next";
import Entete from "@/components/site/Entete";
import { EMAIL } from "@/lib/site";

export const metadata: Metadata = { title: "Confidentialité", robots: { index: false } };

// Les passages surlignés (<mark>) sont à compléter avant la mise en ligne.
export default function Confidentialite() {
    return (
        <>
            <Entete long titre="Ce que nous faisons de vos données" />
            <section className="bloc"><div className="cadre"><div className="texte">
                <h2>Quand vous consultez les offres</h2>
                <p>Vous n’avez pas de compte à créer. Quand vous postulez, vous contactez l’établissement directement, sans passer par DocEmploi.</p>
                <h2>Quand vous remplissez un formulaire</h2>
                <p>Nous recevons ce que vous écrivez dans le formulaire&nbsp;:</p>
                <ul>
                    <li>alerte emploi&nbsp;: votre email, la spécialité et la ville choisies&nbsp;;</li>
                    <li>offre à publier&nbsp;: les informations du poste, votre nom et votre email&nbsp;;</li>
                    <li>contact&nbsp;: votre nom, votre email et votre message.</li>
                </ul>
                <p>Ces formulaires sont transmis par le service Web3Forms à notre boîte mail. Nous les utilisons pour répondre à votre demande.</p>
                <h2>Durée de conservation</h2>
                <p>Nous gardons ces informations pendant <mark>durée à compléter</mark>.</p>
                <h2>Accès et suppression</h2>
                <p>Pour consulter, corriger ou supprimer vos données, ou arrêter une alerte, écrivez à <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>
            </div></div></section>
        </>
    );
}
