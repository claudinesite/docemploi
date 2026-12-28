/** La croix de soin devient une personne, bras ouverts. */
export function Signe({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
            <circle cx="24" cy="8" r="6.5" className="signe-tete" />
            <path d="M17 17h14a2 2 0 0 1 2 2v3h9a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-9v8a3 3 0 0 1-3 3H18a3 3 0 0 1-3-3v-8H6a3 3 0 0 1-3-3v-8a3 3 0 0 1 3-3h9v-3a2 2 0 0 1 2-2Z" className="signe-corps" />
        </svg>
    );
}

export default function Logo() {
    return (
        <span className="logo">
            <Signe className="logo-signe" />
            <span>DocEmploi</span>
        </span>
    );
}
