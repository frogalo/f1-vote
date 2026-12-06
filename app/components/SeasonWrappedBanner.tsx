"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ChevronRight, Flag } from "lucide-react";
import { getSeasonStatus } from "@/app/actions/season";

/** Entry point to the season summary — renders only once the admin has closed the season. */
export default function SeasonWrappedBanner({ className = "" }: { className?: string }) {
    const [year, setYear] = useState<number | null>(null);

    useEffect(() => {
        getSeasonStatus()
            .then(s => s.finished && setYear(s.year))
            .catch(() => {});
    }, []);

    if (!year) return null;

    return (
        <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} className={className}>
            <Link
                href="/season/wrapped"
                className="group relative flex items-center gap-4 overflow-hidden rounded-2xl border border-[#E60000]/45 bg-[#161618] p-4 shadow-[0_14px_34px_rgba(230,0,0,0.18)] transition-transform active:scale-[0.985]"
            >
                <div
                    className="pointer-events-none absolute inset-0 opacity-80"
                    style={{
                        background:
                            "radial-gradient(circle at 12% 50%, rgba(230,0,0,0.28) 0%, transparent 56%), linear-gradient(115deg, transparent 60%, rgba(255,184,0,0.08) 100%)",
                    }}
                />
                <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E60000] text-white shadow-[0_6px_18px_rgba(230,0,0,0.45)]">
                    <Flag className="h-6 w-6" strokeWidth={2.4} />
                </div>
                <div className="relative min-w-0 flex-1">
                    <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#FF4D4D]">
                        Sezon {year} zakończony
                    </div>
                    <div className="text-base font-black leading-tight text-white">
                        Podsumowanie sezonu
                    </div>
                    <div className="mt-0.5 text-xs text-neutral-300">
                        Statystyki, quiz, nagrody i klasyfikacja końcowa
                    </div>
                </div>
                <ChevronRight className="relative h-5 w-5 shrink-0 text-neutral-400 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-white" />
            </Link>
        </motion.div>
    );
}
