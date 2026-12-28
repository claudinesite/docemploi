export type Offre = {
    id: string;
    slug: string;
    titre: string;
    etablissement: string;
    ville: string;
    contrat: string;
    extrait: string;
    categorie: string | null;
    publieeLe: string;
    limite: string | null;
    exemple?: boolean;
};

export type Specialite = { slug: string; nom: string; mots: string[] };

export const VILLES = ["Lomé", "Kpalimé", "Atakpamé", "Sokodé", "Kara", "Dapaong"];
export const CONTRATS = ["CDI", "CDD", "Stage", "Garde"];

/** Les grands métiers, affichés sur l’accueil. */
export const SERVICES: Specialite[] = [
    { slug: "medecine", nom: "Médecine", mots: ["medecin", "docteur", "generaliste"] },
    { slug: "infirmerie", nom: "Infirmerie", mots: ["infirmi", "aide-soignant", "aide soignant"] },
    { slug: "chirurgie", nom: "Chirurgie", mots: ["chirurg", "bloc operatoire", "instrumentiste", "anesthes"] },
    { slug: "maternite", nom: "Maternité", mots: ["sage-femme", "sage femme", "maternite", "accouche", "obstetri", "gyneco"] },
    { slug: "pharmacie", nom: "Pharmacie", mots: ["pharmac"] },
    { slug: "laboratoire", nom: "Laboratoire", mots: ["laborat", "labo", "biolog"] },
];

export const AUTRES_METIERS: Specialite[] = [
    { slug: "kine", nom: "Kiné et rééducation", mots: ["kine", "reeducation"] },
    { slug: "gestion", nom: "Gestion et administration", mots: ["gestion", "administrat", "secretaire", "comptab"] },
];

/** Les spécialités, proposées dans la recherche. */
export const SPECIALITES: Specialite[] = [
    { slug: "medecine-generale", nom: "Médecine générale", mots: ["medecine generale", "generaliste"] },
    { slug: "pediatrie", nom: "Pédiatrie", mots: ["pediatr"] },
    { slug: "cardiologie", nom: "Cardiologie", mots: ["cardiolog"] },
    { slug: "gynecologie", nom: "Gynécologie", mots: ["gyneco"] },
    { slug: "soins-infirmiers", nom: "Soins infirmiers", mots: ["infirmi"] },
    { slug: "ophtalmologie", nom: "Ophtalmologie", mots: ["ophtalmo"] },
    { slug: "orthopedie", nom: "Orthopédie", mots: ["orthoped"] },
    { slug: "neurologie", nom: "Neurologie", mots: ["neurolog"] },
    { slug: "radiologie", nom: "Radiologie", mots: ["radiolog", "imagerie"] },
    { slug: "urgences", nom: "Urgences", mots: ["urgence", "urgentiste"] },
    { slug: "dentaire", nom: "Soins dentaires", mots: ["dentist", "dentaire"] },
    { slug: "anesthesie", nom: "Anesthésie", mots: ["anesthes"] },
];

export const METIERS: Specialite[] = [...SERVICES, ...AUTRES_METIERS];
export const TOUTES: Specialite[] = [...METIERS, ...SPECIALITES];
export const nomSpecialite = (slug?: string | null) => TOUTES.find((s) => s.slug === slug)?.nom ?? "";

export const normaliser = (t: string) =>
    t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

const contient = (texte: string, mots: string[]) => mots.some((m) => ` ${texte}`.match(new RegExp(`[^a-z0-9]${m}`)));

export function correspond(o: Offre, slug: string) {
    const s = TOUTES.find((x) => x.slug === slug);
    if (!s) return true;
    const titre = normaliser(o.titre);
    if (contient(titre, s.mots)) return true;
    if (METIERS.includes(s)) {
        // La catégorie ne sert que si le titre ne désigne aucun métier connu
        // (« Infirmier / Sage-femme » couvre deux métiers différents).
        return !METIERS.some((m) => contient(titre, m.mots)) && contient(normaliser(o.categorie ?? ""), s.mots);
    }
    return contient(normaliser(o.extrait), s.mots);
}

export type Filtres = { q?: string; specialite?: string; ville?: string; contrat?: string };

export function filtrer(offres: Offre[], f: Filtres) {
    const mots = normaliser(f.q ?? "").split(/\s+/).filter(Boolean);
    return offres.filter((o) => {
        const texte = normaliser([o.titre, o.etablissement, o.ville, o.categorie, o.extrait].join(" "));
        return (
            mots.every((m) => texte.includes(m)) &&
            (!f.specialite || correspond(o, f.specialite)) &&
            (!f.ville || o.ville === f.ville) &&
            (!f.contrat || o.contrat === f.contrat)
        );
    });
}

/** Affichés uniquement quand aucune offre réelle n’est publiée. */
export const EXEMPLES: Offre[] = [
    { id: "ex1", slug: "", titre: "Médecin généraliste", etablissement: "Clinique (exemple)", ville: "Lomé", contrat: "CDI", extrait: "Consultations de médecine générale et suivi des patients hospitalisés.", categorie: "Médecin", publieeLe: "il y a 2 jours", limite: null, exemple: true },
    { id: "ex2", slug: "", titre: "Sage-femme de nuit", etablissement: "Maternité (exemple)", ville: "Kara", contrat: "Garde", extrait: "Suivi du travail, accouchements et soins au nouveau-né.", categorie: "Infirmier / Sage-femme", publieeLe: "il y a 3 jours", limite: null, exemple: true },
    { id: "ex3", slug: "", titre: "Infirmier en pédiatrie", etablissement: "Centre de santé (exemple)", ville: "Sokodé", contrat: "CDD", extrait: "Soins infirmiers en service de pédiatrie et accueil des familles.", categorie: "Infirmier / Sage-femme", publieeLe: "il y a 5 jours", limite: null, exemple: true },
    { id: "ex4", slug: "", titre: "Pharmacien d’officine", etablissement: "Pharmacie (exemple)", ville: "Kpalimé", contrat: "CDI", extrait: "Délivrance des ordonnances et conseil aux patients.", categorie: "Pharmacien / Technicien de labo", publieeLe: "il y a 6 jours", limite: null, exemple: true },
];

export const pluriel = (n: number, mot: string) => `${n} ${mot}${n > 1 ? "s" : ""}`;

/** Ouvre la fenêtre « Créer une alerte emploi ». */
export type DetailAlerte = { specialite?: string; ville?: string; exemple?: boolean };
export const ouvrirAlerte = (detail: DetailAlerte = {}) =>
    window.dispatchEvent(new CustomEvent("docemploi:alerte", { detail }));
