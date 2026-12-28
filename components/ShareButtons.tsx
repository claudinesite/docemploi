"use client"

import { useState } from "react"
import { Check, Link2 } from "lucide-react"

export default function ShareButtons({ url, title }: { url: string; title: string }) {
    const [message, setMessage] = useState("Copier le lien")
    const copier = async () => {
        try {
            await navigator.clipboard.writeText(url)
            setMessage("Lien copié")
        } catch {
            setMessage("Copie impossible")
        }
        setTimeout(() => setMessage("Copier le lien"), 2500)
    }
    const lien = "flex h-12 items-center justify-center rounded-lg text-[15px] font-semibold transition-colors"
    const contour = `${lien} border border-[#124EA6] text-[#124EA6] hover:bg-[#E8F0FC]`
    return (
        <div className="grid grid-cols-2 gap-2.5">
            <a className={`${lien} col-span-2 bg-[#124EA6] text-white hover:bg-[#0A1E3F]`} target="_blank" rel="noopener noreferrer" href={`https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`}>WhatsApp</a>
            <a className={contour} target="_blank" rel="noopener noreferrer" href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`}>Facebook</a>
            <a className={contour} target="_blank" rel="noopener noreferrer" href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}>LinkedIn</a>
            <button type="button" onClick={copier} className={`${contour} col-span-2 gap-2`}>
                {message === "Lien copié" ? <Check size={18} aria-hidden="true" /> : <Link2 size={18} aria-hidden="true" />}<span role="status">{message}</span>
            </button>
        </div>
    )
}
