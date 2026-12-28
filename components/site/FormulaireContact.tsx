"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Champ, Choix, Piege, Zone } from "./Champs";
import { envoyer, ERREUR_ENVOI } from "./envoyer";

export default function FormulaireContact() {
    const [etat, setEtat] = useState<"pret" | "envoi" | "ok" | "erreur">("pret");

    async function soumettre(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setEtat("envoi");
        try {
            await envoyer(e.currentTarget, "Message depuis DocEmploi");
            setEtat("ok");
        } catch {
            setEtat("erreur");
        }
    }

    if (etat === "ok") return <div className="envoye" role="status"><h3>Votre message est envoyé</h3><p>Nous vous répondrons à l’adresse que vous avez donnée.</p></div>;

    return (
        <form onSubmit={soumettre} className="formulaire">
            <Piege />
            <div className="duo">
                <Champ label="Votre nom" name="nom" autoComplete="name" />
                <Champ label="Votre email" name="email" type="email" autoComplete="email" />
            </div>
            <Choix label="Vous écrivez au sujet de" name="sujet" defaultValue="">
                <option value="">Choisir</option><option>Ma recherche de poste</option><option>Un recrutement</option><option>Un partenariat</option><option>Un problème sur le site</option><option>Autre chose</option>
            </Choix>
            <Zone label="Votre message" name="message" rows={6} />
            {etat === "erreur" && <p className="erreur" role="alert">{ERREUR_ENVOI}</p>}
            <button type="submit" className="btn btn-bleu" disabled={etat === "envoi"}>{etat === "envoi" ? "Envoi en cours" : "Envoyer le message"}</button>
            <p className="champ-aide">Votre message sert uniquement à vous répondre. <Link href="/confidentialite">Confidentialité</Link></p>
        </form>
    );
}
