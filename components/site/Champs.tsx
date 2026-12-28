"use client";

import { useId, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from "react";
import { AUTRES_METIERS, SERVICES, SPECIALITES, VILLES } from "@/lib/offres";

type Base = { label: string; aide?: string; facultatif?: boolean };

function Cadre({ id, label, aide, facultatif, children }: Base & { id: string; children: ReactNode }) {
    return (
        <div className="champ">
            <label htmlFor={id}>{label}{facultatif && <span> (facultatif)</span>}</label>
            {children}
            {aide && <p id={`${id}-aide`} className="champ-aide">{aide}</p>}
        </div>
    );
}

export function Champ({ label, aide, facultatif, ...p }: Base & InputHTMLAttributes<HTMLInputElement>) {
    const id = useId();
    return <Cadre {...{ id, label, aide, facultatif }}><input id={id} required={!facultatif} aria-describedby={aide ? `${id}-aide` : undefined} {...p} /></Cadre>;
}

export function Zone({ label, aide, facultatif, ...p }: Base & TextareaHTMLAttributes<HTMLTextAreaElement>) {
    const id = useId();
    return <Cadre {...{ id, label, aide, facultatif }}><textarea id={id} rows={5} required={!facultatif} aria-describedby={aide ? `${id}-aide` : undefined} data-lenis-prevent {...p} /></Cadre>;
}

export function Choix({ label, aide, facultatif, children, ...p }: Base & SelectHTMLAttributes<HTMLSelectElement>) {
    const id = useId();
    return <Cadre {...{ id, label, aide, facultatif }}><select id={id} required={!facultatif} {...p}>{children}</select></Cadre>;
}

/** valeur = "nom" pour les emails lisibles, "slug" pour les filtres d’URL */
export function OptionsSpecialites({ valeur = "slug", vide = "Toutes les spécialités" }: { valeur?: "slug" | "nom"; vide?: string }) {
    return (
        <>
            <option value="">{vide}</option>
            <optgroup label="Métiers">
                {[...SERVICES, ...AUTRES_METIERS].map((s) => <option key={s.slug} value={s[valeur]}>{s.nom}</option>)}
            </optgroup>
            <optgroup label="Spécialités">
                {SPECIALITES.map((s) => <option key={s.slug} value={s[valeur]}>{s.nom}</option>)}
            </optgroup>
        </>
    );
}

export function OptionsVilles({ vide = "Tout le Togo" }: { vide?: string }) {
    return <><option value="">{vide}</option>{VILLES.map((v) => <option key={v}>{v}</option>)}</>;
}

/** Piège à robots reconnu par Web3Forms. */
export const Piege = () => <input type="checkbox" name="botcheck" tabIndex={-1} aria-hidden="true" style={{ display: "none" }} />;
