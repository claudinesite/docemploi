import type { Metadata } from "next";
import Link from "next/link";
import CarteOffre from "@/components/site/CarteOffre";
import { Champ, Choix, OptionsSpecialites, OptionsVilles } from "@/components/site/Champs";
import Entete from "@/components/site/Entete";
import PanneauAlerte from "@/components/site/PanneauAlerte";
import { CONTRATS, EXEMPLES, filtrer, nomSpecialite, pluriel, type Filtres } from "@/lib/offres";
import { getOffres } from "@/lib/offres-serveur";

export const metadata: Metadata = {
    title: "Offres d’emploi santé au Togo",
    description: "Toutes les offres d’emploi médical au Togo, par spécialité, par ville et par type de contrat.",
    alternates: { canonical: "/offres" },
};

const PAR_PAGE = 12;
type Params = Record<string, string | string[] | undefined>;

export default async function Offres({ searchParams }: { searchParams: Promise<Params> }) {
    const brut = await searchParams;
    const lire = (cle: string) => (typeof brut[cle] === "string" ? (brut[cle] as string).trim() : "") || undefined;
    const f: Filtres = { q: lire("q"), specialite: lire("specialite"), ville: lire("ville"), contrat: lire("contrat") };
    const { offres, erreur } = await getOffres();
    const trouvees = filtrer(offres, f);
    const pages = Math.max(1, Math.ceil(trouvees.length / PAR_PAGE));
    const page = Math.min(pages, Math.max(1, Math.floor(Number(lire("page"))) || 1));
    const visibles = trouvees.slice((page - 1) * PAR_PAGE, page * PAR_PAGE);
    const actifs = Object.entries(f).filter(([, v]) => v) as [string, string][];
    const cible = [f.q && `« ${f.q} »`, nomSpecialite(f.specialite), f.ville, f.contrat].filter(Boolean).join(", ");

    return (
        <>
            <Entete titre="Les offres d’emploi santé au Togo" />
            <section className="bloc bloc-pale" style={{ paddingTop: "clamp(32px, 4vw, 64px)" }}>
                <div className="cadre liste">
                    <form action="/offres" className="liste-filtres formulaire" key={JSON.stringify(f)} role="search">
                        <h2>Votre recherche</h2>
                        <Champ label="Poste ou établissement" name="q" facultatif defaultValue={f.q} placeholder="Sage-femme, clinique" />
                        <Choix label="Spécialité" name="specialite" facultatif defaultValue={f.specialite ?? ""}><OptionsSpecialites vide="Toutes" /></Choix>
                        <Choix label="Ville" name="ville" facultatif defaultValue={f.ville ?? ""}><OptionsVilles /></Choix>
                        <Choix label="Contrat" name="contrat" facultatif defaultValue={f.contrat ?? ""}><option value="">Tous les contrats</option>{CONTRATS.map((c) => <option key={c}>{c}</option>)}</Choix>
                        <button type="submit" className="btn btn-bleu">Rechercher</button>
                        {actifs.length > 0 && <Link href="/offres" className="lien-nu">Effacer la recherche</Link>}
                    </form>

                    <div>
                        <h2 className="liste-tete">
                            {erreur
                                ? "Les offres ne se chargent pas pour le moment"
                                : trouvees.length > 0
                                    ? `${pluriel(trouvees.length, "poste")}${cible ? ` pour ${cible}` : trouvees.length > 1 ? " ouverts" : " ouvert"}`
                                    : cible ? `Rien pour ${cible} aujourd’hui` : "Aucun poste n’est ouvert aujourd’hui"}
                        </h2>
                        {visibles.length > 0 && <div className="offres-cartes">{visibles.map((o) => <CarteOffre key={o.id} offre={o} />)}</div>}

                        {pages > 1 && (
                            <nav className="pages" aria-label="Pages d’offres">
                                {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
                                    <Link key={n} href={`/offres?${new URLSearchParams([...actifs, ["page", String(n)]])}`} className={`btn btn-petit ${n === page ? "btn-bleu" : "btn-contour"}`} aria-current={n === page ? "page" : undefined} aria-label={`Page ${n}`}>{n}</Link>
                                ))}
                            </nav>
                        )}

                        <PanneauAlerte large filtres={f} titre={trouvees.length ? "Rien ne vous convient ?" : "Soyez prévenu quand il arrive"} texte="Créez une alerte sur cette recherche. Nous vous écrirons quand une annonce correspond." />

                        {offres.length === 0 && (
                            <>
                                <h2 className="liste-tete" style={{ marginTop: 56 }}>À quoi ressemblera une annonce</h2>
                                <p className="liste-note">Ces quatre postes sont des exemples. Ils n’existent pas.</p>
                                <div className="offres-cartes">{EXEMPLES.map((o) => <CarteOffre key={o.id} offre={o} />)}</div>
                            </>
                        )}
                    </div>
                </div>
            </section>
        </>
    );
}
