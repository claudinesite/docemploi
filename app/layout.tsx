import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Toaster } from "sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SITE_URL } from "@/lib/site";

const mona = localFont({
    src: "./fonts/mona-sans.woff2",
    weight: "200 900",
    variable: "--font-mona",
    display: "swap",
    declarations: [{ prop: "font-stretch", value: "75% 125%" }],
});

export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    title: {
        default: "DocEmploi : offres d’emploi santé au Togo",
        template: "%s | DocEmploi",
    },
    description:
        "Trouvez un poste de médecin, infirmier, sage-femme ou pharmacien au Togo, ou publiez une offre pour votre établissement de santé.",
    openGraph: { type: "website", locale: "fr_TG", siteName: "DocEmploi" },
};

export const viewport: Viewport = { themeColor: "#124ea6" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return (
        <html lang="fr" className={mona.variable} suppressHydrationWarning>
            <body className="min-h-screen bg-white font-sans text-gray-900 antialiased">
                <TooltipProvider>{children}</TooltipProvider>
                <Toaster position="bottom-right" richColors theme="light" />
            </body>
        </html>
    );
}
