import Link from "next/link";
import { EMAIL } from "@/lib/site";
import { BoutonAlerte } from "./Alerte";
import Logo from "./Logo";

export default function Pied() {
    return (
        <footer className="pied">
            <div className="cadre">
                <div className="pied-haut">
                    <div>
                        <Logo />
                        <p>Les offres d’emploi de la santé au Togo.</p>
                        <a href={`mailto:${EMAIL}`} className="pied-mail">{EMAIL}</a>
                    </div>
                    <nav className="pied-liens" aria-label="Pied de page">
                        <div>
                            <Link href="/offres">Voir les offres</Link>
                            <BoutonAlerte>Créer une alerte emploi</BoutonAlerte>
                            <Link href="/recruter">Publier une offre</Link>
                        </div>
                        <div>
                            <Link href="/a-propos">À propos</Link>
                            <Link href="/contact">Contact</Link>
                        </div>
                        <div>
                            <Link href="/mentions-legales">Mentions légales</Link>
                            <Link href="/confidentialite">Confidentialité</Link>
                        </div>
                    </nav>
                </div>
                <p className="pied-bas">
                    <span>© {new Date().getFullYear()} DocEmploi, Lomé, Togo</span>
                    <span>Site créé par <a href="https://claudiadev.vercel.app/" target="_blank" rel="noopener noreferrer">claudiadev</a></span>
                </p>
            </div>
        </footer>
    );
}
