import SiteLayout from "./(site)/layout";
import Introuvable from "./(site)/not-found";

/** Toute adresse inconnue garde la navigation du site. */
export default function NotFound() {
    return <SiteLayout><Introuvable /></SiteLayout>;
}
