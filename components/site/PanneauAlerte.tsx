"use client";

import { BoutonAlerte } from "./Alerte";
import { Signe } from "./Logo";
import { nomSpecialite, type Filtres } from "@/lib/offres";

export default function PanneauAlerte({ titre, texte, filtres = {}, large }: { titre: string; texte: string; filtres?: Filtres; large?: boolean }) {
    const cible = [nomSpecialite(filtres.specialite), filtres.ville].filter(Boolean).join(", ");
    return (
        <aside className="panneau-alerte" data-large={large || undefined}>
            <div className="ondes" aria-hidden="true"><i /><i /><i /><Signe /></div>
            <div>
                <h3>{titre}</h3>
                <p>{texte}</p>
                <BoutonAlerte className="btn btn-bleu" magnetique detail={{ specialite: filtres.specialite, ville: filtres.ville }}>
                    {cible ? `Créer l’alerte ${cible}` : "Créer une alerte emploi"}
                </BoutonAlerte>
            </div>
        </aside>
    );
}
