import { WEB3FORMS_KEY } from "@/lib/site";

/** Envoie un formulaire dans la boîte mail de DocEmploi. Lève une erreur si l’envoi échoue. */
export async function envoyer(formulaire: HTMLFormElement, sujet: string) {
    const donnees = new FormData(formulaire);
    donnees.append("access_key", WEB3FORMS_KEY);
    donnees.append("subject", sujet);
    donnees.append("from_name", "Site DocEmploi");
    const reponse = await fetch("https://api.web3forms.com/submit", { method: "POST", body: donnees });
    const resultat = await reponse.json().catch(() => null);
    if (!reponse.ok || !resultat?.success) throw new Error("envoi");
}

export const ERREUR_ENVOI = "L’envoi n’a pas abouti. Vérifiez votre connexion et réessayez, ou écrivez à docemplois@gmail.com.";
