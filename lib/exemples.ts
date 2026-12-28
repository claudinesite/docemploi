// Offres d’exemple : affichées uniquement quand aucune vraie offre n’est publiée.
type Exemple = { slug: string; titre: string; etablissement: string; ville: string; contrat: string; categorie: string; description: string; missions: string[]; profil: string[] }

export const EXEMPLES: Exemple[] = [
    { slug: 'exemple-medecin-generaliste', titre: 'Médecin généraliste', etablissement: 'Clinique (exemple)', ville: 'Lomé', contrat: 'CDI', categorie: 'Médecine', description: 'Consultations de médecine générale et suivi des patients hospitalisés.',
        missions: ['Assurer les consultations de médecine générale', 'Suivre les patients hospitalisés', 'Prescrire et interpréter les examens', 'Travailler avec l’équipe infirmière'], profil: ['Diplôme de docteur en médecine', 'Bon contact avec les patients', 'Disponible pour des gardes'] },
    { slug: 'exemple-sage-femme-de-nuit', titre: 'Sage-femme de nuit', etablissement: 'Maternité (exemple)', ville: 'Kara', contrat: 'Garde', categorie: 'Sage-femme', description: 'Suivi du travail, accouchements et soins au nouveau-né.',
        missions: ['Suivre le travail et réaliser les accouchements', 'Donner les premiers soins au nouveau-né', 'Accompagner les mères après la naissance', 'Alerter le médecin si nécessaire'], profil: ['Diplôme de sage-femme', 'Habitude du travail de nuit', 'Calme et sens de l’écoute'] },
    { slug: 'exemple-infirmier-en-pediatrie', titre: 'Infirmier en pédiatrie', etablissement: 'Centre de santé (exemple)', ville: 'Sokodé', contrat: 'CDD', categorie: 'Infirmerie', description: 'Soins infirmiers en service de pédiatrie et accueil des familles.',
        missions: ['Réaliser les soins infirmiers des enfants', 'Accueillir et informer les familles', 'Tenir à jour les dossiers de soins'], profil: ['Diplôme d’infirmier', 'Expérience avec les enfants appréciée', 'Patience et rigueur'] },
    { slug: 'exemple-pharmacien-d-officine', titre: 'Pharmacien d’officine', etablissement: 'Pharmacie (exemple)', ville: 'Kpalimé', contrat: 'CDI', categorie: 'Pharmacie', description: 'Délivrance des ordonnances et conseil aux patients.',
        missions: ['Contrôler et délivrer les ordonnances', 'Conseiller les patients', 'Gérer les stocks de médicaments'], profil: ['Diplôme de pharmacien', 'Sens du conseil', 'Organisation'] },
    { slug: 'exemple-technicien-de-laboratoire', titre: 'Technicien de laboratoire', etablissement: 'Laboratoire (exemple)', ville: 'Lomé', contrat: 'CDD', categorie: 'Laboratoire', description: 'Prélèvements, analyses et contrôle qualité des résultats.',
        missions: ['Réaliser les prélèvements et les analyses', 'Contrôler la qualité des résultats', 'Entretenir le matériel'], profil: ['Diplôme de technicien de laboratoire', 'Précision', 'Respect des règles d’hygiène'] },
    { slug: 'exemple-kinesitherapeute', titre: 'Kinésithérapeute', etablissement: 'Hôpital (exemple)', ville: 'Atakpamé', contrat: 'Stage', categorie: 'Physiatrie', description: 'Rééducation des patients après une opération ou un accident.',
        missions: ['Participer aux séances de rééducation', 'Suivre les progrès des patients', 'Préparer le matériel'], profil: ['Étudiant en kinésithérapie', 'Envie d’apprendre', 'Bon contact avec les patients'] },
]

const liste = (l: string[]) => `<ul>${l.map((x) => `<li>${x}</li>`).join('')}</ul>`

/** Même forme qu’une offre de la base, pour utiliser la même page de détails. */
export function offreExemple(slug: string) {
    const e = EXEMPLES.find((x) => x.slug === slug)
    return e && {
        titre: e.titre, nom_etablissement: e.etablissement, ville_togolaise: e.ville, type_contrat: e.contrat, categories: { nom: e.categorie },
        date_limite_candidature: null, created_at: null, contact_postulation: 'Le contact s’affichera ici',
        description: `<p>${e.description}</p><h3>Missions</h3>${liste(e.missions)}<h3>Profil recherché</h3>${liste(e.profil)}`,
    }
}
