import type { ReactNode } from "react";
import { Signe } from "./Logo";

export default function Entete({ titre, children, long, avant }: { titre: string; children?: ReactNode; long?: boolean; avant?: ReactNode }) {
    return (
        <section className="entete">
            <Signe className="entete-signe" />
            <div className="cadre">
                {avant}
                <h1 className={long ? "long" : undefined}>{titre}</h1>
                {children}
            </div>
        </section>
    );
}
