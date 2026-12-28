"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { nomSpecialite, ouvrirAlerte, type DetailAlerte } from "@/lib/offres";
import { Champ, Choix, OptionsSpecialites, OptionsVilles, Piege } from "./Champs";
import { envoyer, ERREUR_ENVOI } from "./envoyer";

export function BoutonAlerte({ children, className, detail, magnetique }: { children: ReactNode; className?: string; detail?: DetailAlerte; magnetique?: boolean }) {
    return <button type="button" className={className} onClick={() => ouvrirAlerte(detail)} data-magnetic={magnetique || undefined}>{children}</button>;
}

export function FormulaireAlerte({ specialite, ville }: DetailAlerte) {
    const [etat, setEtat] = useState<"pret" | "envoi" | "ok" | "erreur">("pret");

    async function soumettre(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setEtat("envoi");
        try {
            await envoyer(e.currentTarget, "Nouvelle alerte emploi");
            setEtat("ok");
        } catch {
            setEtat("erreur");
        }
    }

    if (etat === "ok")
        return (
            <div className="envoye" role="status">
                <h3>Votre alerte est enregistrée</h3>
                <p>Nous vous écrirons quand un poste correspondra à votre recherche.</p>
            </div>
        );

    return (
        <form onSubmit={soumettre} className="formulaire">
            <Piege />
            <Champ label="Votre email" type="email" name="email" autoComplete="email" placeholder="nom@exemple.com" />
            <Choix label="Métier ou spécialité" name="Spécialité" facultatif defaultValue={nomSpecialite(specialite)}><OptionsSpecialites valeur="nom" /></Choix>
            <Choix label="Ville" name="Ville" facultatif defaultValue={ville ?? ""}><OptionsVilles /></Choix>
            {etat === "erreur" && <p className="erreur" role="alert">{ERREUR_ENVOI}</p>}
            <button type="submit" className="btn btn-bleu" disabled={etat === "envoi"}>{etat === "envoi" ? "Envoi en cours" : "Créer mon alerte"}</button>
            <p className="champ-aide">Votre email sert uniquement à vous prévenir. <Link href="/confidentialite">Confidentialité</Link></p>
        </form>
    );
}

export default function Alerte() {
    const dialogue = useRef<HTMLDialogElement>(null);
    const [detail, setDetail] = useState<DetailAlerte & { n: number }>({ n: 0 });

    useEffect(() => {
        const ouvrir = (e: Event) => {
            setDetail((d) => ({ ...(e as CustomEvent<DetailAlerte>).detail, n: d.n + 1 }));
            if (!dialogue.current?.open) dialogue.current?.showModal();
            window.dispatchEvent(new CustomEvent("docemploi:pause", { detail: true }));
        };
        window.addEventListener("docemploi:alerte", ouvrir);
        return () => window.removeEventListener("docemploi:alerte", ouvrir);
    }, []);

    const fermer = () => dialogue.current?.close();

    return (
        <dialog
            ref={dialogue}
            className="alerte"
            aria-labelledby="alerte-titre"
            data-lenis-prevent
            onClose={() => window.dispatchEvent(new CustomEvent("docemploi:pause", { detail: false }))}
            onClick={(e) => e.target === e.currentTarget && fermer()}
        >
            <div className="alerte-corps">
                <button type="button" className="alerte-fermer" onClick={fermer}>Fermer</button>
                <h2 id="alerte-titre">{detail.exemple ? "Cette offre est un exemple" : "Créer une alerte emploi"}</h2>
                <p>{detail.exemple ? "Aucun vrai poste comme celui-ci n’est encore en ligne. Laissez votre email et nous vous préviendrons dès qu’il y en a un." : "Dites-nous ce que vous cherchez. Nous vous écrirons quand un poste correspondra."}</p>
                <FormulaireAlerte key={detail.n} specialite={detail.specialite} ville={detail.ville} />
            </div>
        </dialog>
    );
}
