"use client";

import Link from "next/link";
import { CalendarDays, MapPin } from "lucide-react";
import { ouvrirAlerte, type Offre } from "@/lib/offres";
import { Signe } from "./Logo";

export default function CarteOffre({ offre: o, apercu, titre: H = "h3" }: { offre: Offre; apercu?: boolean; titre?: "h2" | "h3" }) {
    const action = "Postuler";
    return (
        <article className="offre" data-contrat={o.contrat}>
            <div className="offre-haut">
                <span className="offre-signe"><Signe /></span>
                <span className="offre-tags">
                    {o.exemple && <span className="tag tag-exemple">Exemple</span>}
                    {o.contrat && <span className="tag">{o.contrat}</span>}
                </span>
            </div>
            <H className="offre-titre">
                {o.exemple || apercu ? o.titre : <Link href={`/emploi/${o.slug}`}>{o.titre}</Link>}
            </H>
            <p className="offre-lieu">{o.etablissement}</p>
            <ul className="offre-infos">
                <li><MapPin aria-hidden="true" size={17} />{o.ville}</li>
                <li><CalendarDays aria-hidden="true" size={17} />{o.limite ? `Jusqu’au ${o.limite}` : `Publiée ${o.publieeLe}`}</li>
            </ul>
            {!apercu && (o.exemple ? (
                <button type="button" className="offre-action" onClick={() => ouvrirAlerte({ exemple: true, ville: o.ville })} aria-label={`${action} : ${o.titre} (exemple)`}>{action}</button>
            ) : (
                <span className="offre-action" aria-hidden="true">{action}</span>
            ))}
        </article>
    );
}
