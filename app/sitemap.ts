import type { MetadataRoute } from "next";
import { getOffres } from "@/lib/offres-serveur";
import { SITE_URL } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const { offres } = await getOffres();
    return [
        ...["", "/offres", "/recruter", "/a-propos", "/contact"].map((p) => ({ url: SITE_URL + p })),
        ...offres.map((o) => ({ url: `${SITE_URL}/emploi/${o.slug}` })),
    ];
}
