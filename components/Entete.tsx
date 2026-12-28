import type { ReactNode } from "react"

/** Bandeau bleu des pages intérieures, identique à celui de l’accueil. */
export default function Entete({ children, texte }: { children: ReactNode; texte: string }) {
    return (
        <section className="bg-[#124EA6] pt-18 text-white md:pt-20">
            <div className="mx-auto max-w-[1440px] px-5 pb-10 pt-8 md:px-10 md:pb-14 md:pt-14">
                <h1 className="text-[34px] font-light leading-[1.1] text-balance md:text-[41.4px]">{children}</h1>
                <p className="mt-4 max-w-[60ch] text-lg italic leading-[1.43] text-white/90">{texte}</p>
            </div>
        </section>
    )
}
