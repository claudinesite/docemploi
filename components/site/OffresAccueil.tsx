import Link from "next/link";
import { EXEMPLES, pluriel, type Offre } from "@/lib/offres";
import CarteOffre from "./CarteOffre";
import PanneauAlerte from "./PanneauAlerte";

const MAX = 6;

export default function OffresAccueil({ offres, erreur }: { offres: Offre[]; erreur: boolean }) {
    const exemples = offres.length === 0;
    return (
        <>
            <p className="offres-etat">
                {!exemples
                    ? `${pluriel(offres.length, "poste")} ${offres.length > 1 ? "ouverts" : "ouvert"}`
                    : erreur
                        ? "Les postes ne se chargent pas pour le moment. Voici des exemples d’annonces."
                        : "Aucun poste n’est ouvert aujourd’hui. Voici des exemples d’annonces."}
            </p>
            <div className="offres-grille">
                <div className="offres-cartes">
                    {(exemples ? EXEMPLES : offres.slice(0, MAX)).map((o) => <CarteOffre key={o.id} offre={o} />)}
                </div>
                <PanneauAlerte
                    titre="Recevez les prochains postes par email"
                    texte="Choisissez une spécialité et une ville. Nous vous écrirons dès qu’une annonce correspond."
                />
            </div>
            {offres.length > MAX && <p className="offres-suite"><Link href="/offres" className="btn btn-bleu" data-magnetic>Voir les {offres.length} postes</Link></p>}
        </>
    );
}
