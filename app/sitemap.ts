import type { MetadataRoute } from "next";
import { createClient } from "@supabase/supabase-js";
import { SITE_URL } from "@/lib/site";

// Page générée à l’avance puis rafraîchie toutes les heures : pas de session, donc pas de cookies.
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { auth: { persistSession: false } });
    const { data } = await supabase
        .from("jobs")
        .select("slug")
        .eq("est_publie", true)
        .or(`date_limite_candidature.is.null,date_limite_candidature.gte.${new Date().toISOString().slice(0, 10)}`);
    return [
        ...["", "/offres", "/recruter", "/a-propos", "/contact"].map((p) => ({ url: SITE_URL + p })),
        ...(data ?? []).map((o) => ({ url: `${SITE_URL}/emploi/${o.slug}` })),
    ];
}
