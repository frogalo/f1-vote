import type { Metadata } from "next";
import { Barlow_Condensed, Space_Grotesk, JetBrains_Mono } from "next/font/google";

const barlowCondensed = Barlow_Condensed({
    subsets: ["latin", "latin-ext"],
    weight: ["600", "700", "800", "900"],
    style: ["normal", "italic"],
    variable: "--font-f1-display",
    display: "swap",
});

const spaceGrotesk = Space_Grotesk({
    subsets: ["latin", "latin-ext"],
    weight: ["400", "500", "600", "700"],
    variable: "--font-f1-sans",
    display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
    subsets: ["latin", "latin-ext"],
    weight: ["500", "700", "800"],
    variable: "--font-f1-mono",
    display: "swap",
});

export const metadata: Metadata = {
    title: "Podsumowanie Sezonu 2026 · F1 Typy",
    description: "Interaktywna kronika sezonu F1 Typy 2026 — statystyki, nagrody, styl jazdy i klasyfikacja końcowa.",
};

export default function SeasonSummaryLayout({ children }: { children: React.ReactNode }) {
    return (
        <div
            className={`${barlowCondensed.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} season-summary-root`}
            style={{ fontFamily: "var(--font-f1-sans), system-ui, sans-serif" }}
        >
            {children}
        </div>
    );
}
