"use client";

import { useState } from "react";

export default function Partage({ url, titre }: { url: string; titre: string }) {
    const [copie, setCopie] = useState<"" | "ok" | "non">("");
    const copier = async () => {
        try {
            await navigator.clipboard.writeText(url);
            setCopie("ok");
        } catch {
            setCopie("non");
        }
        setTimeout(() => setCopie(""), 2500);
    };
    return (
        <div className="partage">
            <a href={`https://wa.me/?text=${encodeURIComponent(`${titre} ${url}`)}`} target="_blank" rel="noopener noreferrer">Partager sur WhatsApp</a>
            <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`} target="_blank" rel="noopener noreferrer">Facebook</a>
            <button type="button" onClick={copier}><span role="status">{copie === "ok" ? "Lien copié" : copie === "non" ? "Copie impossible" : "Copier le lien"}</span></button>
        </div>
    );
}
