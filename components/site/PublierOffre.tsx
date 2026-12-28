"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { CONTRATS, nomSpecialite, type Offre } from "@/lib/offres";
import CarteOffre from "./CarteOffre";
import { Champ, Choix, OptionsSpecialites, OptionsVilles, Piege, Zone } from "./Champs";
import { envoyer, ERREUR_ENVOI } from "./envoyer";

export default function PublierOffre({ poste = "", specialite, ville = "" }: { poste?: string; specialite?: string; ville?: string }) {
    const [etat, setEtat] = useState<"pret" | "envoi" | "ok" | "erreur">("pret");
    const [v, setV] = useState({ Poste: poste, Établissement: "", Ville: ville, Contrat: "", "Date limite": "" });

    const suivre = (e: FormEvent<HTMLFormElement>) => {
        const c = e.target as HTMLInputElement;
        if (c.name in v) setV((p) => ({ ...p, [c.name]: c.value }));
    };

    async function soumettre(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setEtat("envoi");
        try {
            await envoyer(e.currentTarget, `Nouvelle offre à publier : ${v.Poste}`);
            setEtat("ok");
        } catch {
            setEtat("erreur");
        }
    }

    const apercu: Offre = {
        id: "apercu", slug: "", extrait: "", categorie: null,
        titre: v.Poste || "Votre poste", etablissement: v.Établissement || "Votre établissement", ville: v.Ville || "Votre ville", contrat: v.Contrat,
        publieeLe: "aujourd’hui",
        limite: v["Date limite"] ? new Date(v["Date limite"]).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }) : null,
    };

    return (
        <div className="publier">
            {etat === "ok" ? (
                <div className="envoye" role="status">
                    <h3>Nous avons reçu votre offre</h3>
                    <p>Nous la relisons et nous vous écrivons avant de la publier.</p>
                </div>
            ) : (
                <form onSubmit={soumettre} onInput={suivre} className="formulaire">
                    <Piege />
                    <fieldset>
                        <legend>Le poste</legend>
                        <Champ label="Intitulé du poste" name="Poste" defaultValue={poste} placeholder="Infirmier de nuit" />
                        <div className="duo">
                            <Choix label="Métier ou spécialité" name="Spécialité" defaultValue={nomSpecialite(specialite)}><OptionsSpecialites valeur="nom" vide="Choisir" /></Choix>
                            <Choix label="Ville" name="Ville" defaultValue={ville}><OptionsVilles vide="Choisir" /></Choix>
                            <Choix label="Type de contrat" name="Contrat" defaultValue=""><option value="">Choisir</option>{CONTRATS.map((c) => <option key={c}>{c}</option>)}</Choix>
                            <Champ label="Date limite" name="Date limite" type="date" facultatif />
                        </div>
                        <Zone label="Description" name="Description" placeholder="Missions, profil recherché, horaires" />
                        <Champ label="Contact pour les candidats" name="Contact candidats" aide="Un email ou un numéro de téléphone. Il sera visible sur l’annonce." />
                    </fieldset>
                    <fieldset>
                        <legend>Votre établissement</legend>
                        <Champ label="Nom de l’établissement" name="Établissement" autoComplete="organization" />
                        <div className="duo">
                            <Champ label="Votre nom" name="Nom" autoComplete="name" />
                            <Champ label="Votre email" name="email" type="email" autoComplete="email" />
                        </div>
                    </fieldset>
                    {etat === "erreur" && <p className="erreur" role="alert">{ERREUR_ENVOI}</p>}
                    <button type="submit" className="btn btn-bleu" disabled={etat === "envoi"}>{etat === "envoi" ? "Envoi en cours" : "Envoyer mon offre"}</button>
                    <p className="champ-aide">Vos coordonnées servent à traiter cette offre. <Link href="/confidentialite">Confidentialité</Link></p>
                </form>
            )}
            <aside className="publier-apercu">
                <p>Aperçu de votre annonce</p>
                <div style={{ padding: 22, borderRadius: 32, background: "var(--bleu-clair)" }}><CarteOffre offre={apercu} apercu /></div>
            </aside>
        </div>
    );
}
