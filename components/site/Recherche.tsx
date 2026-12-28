import { Search } from "lucide-react";
import { OptionsSpecialites, OptionsVilles } from "./Champs";

/** Formulaire natif : la recherche fonctionne même sans JavaScript. */
export default function Recherche() {
    return (
        <form action="/offres" role="search" className="recherche recherche-barre">
            <label className="recherche-champ recherche-large">
                <span>Poste ou établissement</span>
                <input type="text" name="q" placeholder="Sage-femme, clinique" autoComplete="off" />
            </label>
            <label className="recherche-champ">
                <span>Spécialité</span>
                <select name="specialite" defaultValue=""><OptionsSpecialites vide="Toutes" /></select>
            </label>
            <label className="recherche-champ">
                <span>Ville</span>
                <select name="ville" defaultValue=""><OptionsVilles /></select>
            </label>
            <button type="submit" className="btn btn-bleu"><Search size={20} aria-hidden="true" />Rechercher</button>
        </form>
    );
}
