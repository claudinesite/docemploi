import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Entete from "@/components/site/Entete";

export const metadata: Metadata = {
    title: "À propos",
    description: "DocEmploi rassemble les offres d’emploi de la santé au Togo pour rapprocher soignants et établissements.",
    alternates: { canonical: "/a-propos" },
};

export default function APropos() {
    return (
        <>
            <Entete titre="Un seul endroit pour l’emploi en santé au Togo" />
            <section className="bloc">
                <div className="cadre moitie">
                    <div className="moitie-photo"><Image src="/images/echange.jpg" alt="Une soignante discute avec un homme, un ordinateur portable sur les genoux" fill sizes="(max-width: 860px) 100vw, 50vw" style={{ objectPosition: "56% 50%" }} data-parallax="5" /></div>
                    <div>
                        <h2 className="titre" data-split>Pourquoi nous avons créé DocEmploi</h2>
                        <div className="texte">
                            <p>Au Togo, les postes de santé circulent souvent de bouche à oreille ou se perdent parmi d’autres annonces. Un infirmier disponible à Kara peut ignorer qu’une clinique le cherche.</p>
                            <p>DocEmploi rassemble ces postes au même endroit et ne publie rien d’autre que des emplois de la santé.</p>
                            <p>Les candidats consultent les offres gratuitement et contactent les établissements sans intermédiaire.</p>
                        </div>
                    </div>
                </div>
            </section>
            <section className="bloc bloc-clair">
                <div className="cadre">
                    <h2 className="titre" data-split>Vous cherchez un poste, ou quelqu’un pour l’occuper&nbsp;?</h2>
                    <div className="actions"><Link href="/offres" className="btn btn-bleu" data-magnetic>Je cherche un poste</Link><Link href="/recruter" className="btn btn-contour" data-magnetic>Je recrute</Link></div>
                </div>
            </section>
        </>
    );
}
