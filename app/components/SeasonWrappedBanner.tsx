"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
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
                className="group relative flex items-center gap-4 overflow-hidden rounded-3xl border border-[#E60000]/40 bg-[#1C1C1E] p-5 shadow-2xl shadow-red-900/20 transition-transform active:scale-[0.98]"
            >
                <motion.div
                    className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-[#E60000]/30 blur-3xl"
                    animate={{ x: [0, 60, 0], opacity: [0.6, 1, 0.6] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                />
                <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#E60000] text-3xl">🏁</div>
                <div className="relative min-w-0 flex-1">
                    <div className="text-[10px] font-black uppercase tracking-[0.3em] text-[#E60000]">Sezon {year} zakończony</div>
                    <div className="text-lg font-black leading-tight text-white">Zobacz swoje podsumowanie sezonu</div>
                    <div className="text-xs text-gray-400">Statystyki, nagrody i klasyfikacja końcowa</div>
                </div>
                <ChevronRight className="relative h-6 w-6 shrink-0 text-gray-500 transition-transform group-hover:translate-x-1 group-hover:text-white" />
            </Link>
        </motion.div>
    );
}
