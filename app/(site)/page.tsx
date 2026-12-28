import Image from "next/image";
import Link from "next/link";
import { Signe } from "@/components/site/Logo";
import OffresAccueil from "@/components/site/OffresAccueil";
import Recherche from "@/components/site/Recherche";
import { correspond, METIERS } from "@/lib/offres";
import { getOffres } from "@/lib/offres-serveur";

const TITRE = "Trouvez votre poste dans la santé au Togo";

export default async function Accueil() {
    const { offres, erreur } = await getOffres();

    return (
        <>
            <section className="heros">
                <div className="heros-croix" aria-hidden="true"><Signe /></div>
                <div className="cadre heros-texte">
                    <h1 aria-label={TITRE}>
                        {TITRE.split(" ").map((m, i) => (
                            <span key={i} aria-hidden="true"><span className="heros-mot"><span style={{ animationDelay: `${0.05 + i * 0.05}s` }}>{m}</span></span> </span>
                        ))}
                    </h1>
                    <p>Médecins, infirmiers, sages-femmes, pharmaciens&nbsp;: les offres des établissements de santé, de Lomé à Dapaong.</p>
                </div>
                <div className="heros-photo">
                    <Image src="/images/soignante.webp" alt="Une soignante souriante, en blouse bleue, stéthoscope autour du cou" width={1256} height={1288} priority sizes="(max-width: 959px) 66vw, 39vw" />
                </div>
                <div className="cadre heros-recherche"><Recherche /></div>
            </section>

            <section className="metiers" aria-labelledby="titre-metiers">
                <div className="cadre">
                    <h2 id="titre-metiers">Choisir un métier</h2>
                    <ul>
                        {METIERS.map((m) => {
                            const n = offres.filter((o) => correspond(o, m.slug)).length;
                            return <li key={m.slug}><Link href={`/offres?specialite=${m.slug}`}>{m.nom}{n > 0 && <small>{n}<span className="lecteur"> {n > 1 ? "postes" : "poste"}</span></small>}</Link></li>;
                        })}
                    </ul>
                </div>
            </section>

            <section id="offres" className="bloc bloc-pale" aria-labelledby="titre-offres">
                <div className="cadre">
                    <h2 id="titre-offres" className="titre" data-split>Les derniers postes</h2>
                    <OffresAccueil offres={offres} erreur={erreur} />
                </div>
            </section>

            <section className="recruteurs" aria-labelledby="titre-recruteurs">
                <div className="cadre">
                    <div>
                        <h2 id="titre-recruteurs" className="titre" data-split>Vous recrutez&nbsp;?</h2>
                        <p>Décrivez le poste, nous relisons l’annonce et nous la publions. Les candidats vous contactent directement.</p>
                    </div>
                    <Link href="/recruter#formulaire" className="btn btn-blanc" data-magnetic>Publier une offre</Link>
                </div>
            </section>
        </>
    );
}
