"use client"

import { useState, type FormEvent } from "react"

const champ = "w-full rounded-lg border border-slate-400 bg-white px-4 text-base text-[#0A1E3F] outline-none transition-colors placeholder:text-slate-500 hover:border-[#124EA6] focus:border-[#124EA6] focus:ring-2 focus:ring-[#124EA6]/25"
const etiquette = "mb-1.5 block text-[15px] font-semibold text-[#0A1E3F]"

export default function ContactForm() {
    const [etat, setEtat] = useState<"pret" | "envoi" | "ok" | "erreur">("pret")

    const envoyer = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        const formulaire = e.currentTarget
        const donnees = new FormData(formulaire)
        donnees.append("access_key", "c9e28428-3efe-4a64-8852-750b7caa466a")
        setEtat("envoi")
        try {
            const reponse = await fetch("https://api.web3forms.com/submit", { method: "POST", body: donnees })
            const resultat = await reponse.json()
            if (!resultat.success) throw new Error()
            formulaire.reset()
            setEtat("ok")
        } catch {
            setEtat("erreur")
        }
    }

    return (
        <form onSubmit={envoyer} className="grid gap-5 sm:grid-cols-2">
            <div><label htmlFor="nom" className={etiquette}>Nom</label><input id="nom" name="nom" required autoComplete="family-name" className={`${champ} h-12`} /></div>
            <div><label htmlFor="prenom" className={etiquette}>Prénom</label><input id="prenom" name="prenom" required autoComplete="given-name" className={`${champ} h-12`} /></div>
            <div className="sm:col-span-2"><label htmlFor="email" className={etiquette}>Email</label><input id="email" name="email" type="email" required autoComplete="email" placeholder="nom@exemple.com" className={`${champ} h-12`} /></div>
            <div className="sm:col-span-2">
                <label htmlFor="sujet" className={etiquette}>Sujet</label>
                <select id="sujet" name="sujet" required defaultValue="" className={`${champ} h-12 cursor-pointer`}>
                    <option value="">Choisir un sujet</option>
                    <option value="offre">Une question sur une offre</option>
                    <option value="etablissement">Je représente un établissement</option>
                    <option value="partenariat">Un partenariat</option>
                    <option value="bug">Un problème sur le site</option>
                    <option value="autre">Autre demande</option>
                </select>
            </div>
            <div className="sm:col-span-2"><label htmlFor="message" className={etiquette}>Message</label><textarea id="message" name="message" rows={6} required className={`${champ} resize-y py-3`} /></div>
            <div className="sm:col-span-2" aria-live="polite">
                {etat === "ok" && <p className="mb-4 rounded-lg bg-[#E8F0FC] p-4 text-[15px] font-semibold text-[#124EA6]">Votre message est envoyé. Nous vous répondrons par email.</p>}
                {etat === "erreur" && <p className="mb-4 rounded-lg border-2 border-[#124EA6] p-4 text-[15px] font-semibold text-[#0A1E3F]">Le message n’est pas parti. Vérifiez votre connexion et réessayez, ou écrivez à docemplois@gmail.com.</p>}
                <button type="submit" disabled={etat === "envoi"} className="h-14 w-full rounded-lg bg-[#124EA6] px-9 text-[15px] font-semibold text-white transition-colors hover:bg-[#0A1E3F] disabled:opacity-60 sm:w-auto">{etat === "envoi" ? "Envoi en cours" : "Envoyer le message"}</button>
            </div>
        </form>
    )
}
