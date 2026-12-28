import Link from "next/link";
import Entete from "@/components/site/Entete";

export default function Introuvable() {
    return (
        <Entete titre="Cette page n’existe plus">
            <p>L’offre a peut-être été pourvue ou retirée.</p>
            <div className="actions" style={{ marginTop: 32 }}><Link href="/offres" className="btn btn-blanc">Voir les offres ouvertes</Link></div>
        </Entete>
    );
}
