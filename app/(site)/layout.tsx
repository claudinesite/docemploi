import "./site.css";
import Alerte from "@/components/site/Alerte";
import Mouvement from "@/components/site/Mouvement";
import Nav from "@/components/site/Nav";
import Pied from "@/components/site/Pied";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="site">
            <a href="#contenu" className="evitement">Aller au contenu</a>
            <Nav />
            <main id="contenu">{children}</main>
            <Pied />
            <Alerte />
            <Mouvement />
        </div>
    );
}
