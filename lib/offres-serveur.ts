import "server-only";
import { cache } from "react";
import { createClient } from "@/utils/supabase/server";
import type { Offre } from "./offres";

export const texteBrut = (html: string) =>
    html.replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&#39;|&rsquo;/g, "’").replace(/&quot;/g, "\"").replace(/\s+/g, " ").trim();

export function ilYA(iso: string) {
    const jours = Math.floor((Date.now() - new Date(iso).getTime()) / 86_400_000);
    if (jours <= 0) return "aujourd’hui";
    if (jours === 1) return "hier";
    if (jours < 30) return `il y a ${jours} jours`;
    const mois = Math.floor(jours / 30);
    return mois < 12 ? `il y a ${mois} mois` : "il y a plus d’un an";
}

export const dateLongue = (iso: string) =>
    new Date(iso).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

/** Date du jour au Togo (UTC+0), au format AAAA-MM-JJ. */
export const aujourdhui = () => new Date().toISOString().slice(0, 10);

/** Offres publiées dont la date limite n’est pas dépassée. `erreur` distingue une panne d’une base vide. */
export const getOffres = cache(async (): Promise<{ offres: Offre[]; erreur: boolean }> => {
    const supabase = await createClient();
    const { data, error } = await supabase
        .from("jobs")
        .select("*, categories(nom)")
        .eq("est_publie", true)
        .or(`date_limite_candidature.is.null,date_limite_candidature.gte.${aujourdhui()}`)
        .order("created_at", { ascending: false });

    if (error) {
        console.error("Lecture des offres impossible :", error.message);
        return { offres: [], erreur: true };
    }

    return {
        erreur: false,
        offres: (data ?? []).map((j) => ({
            id: j.id,
            slug: j.slug,
            titre: j.titre,
            etablissement: j.nom_etablissement,
            ville: j.ville_togolaise,
            contrat: j.type_contrat,
            extrait: texteBrut(j.description ?? "").slice(0, 400),
            categorie: (j.categories as { nom: string } | null)?.nom ?? null,
            publieeLe: ilYA(j.created_at),
            limite: j.date_limite_candidature ? dateLongue(j.date_limite_candidature) : null,
        })),
    };
});
