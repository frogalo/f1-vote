"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { clsx } from "clsx";
import {
    ArrowDown,
    ArrowUp,
    Check,
    ChevronRight,
    Crown,
    FastForward,
    Flag,
    Pause,
    Play,
    RotateCcw,
    Sparkles,
    Trophy,
} from "lucide-react";
import type {
    SWChampPredictionRow,
    SWPersonal,
    SWSeasonPredStanding,
    SWStanding,
} from "@/lib/seasonWrapped";
import {
    DriverAvatar,
    EASE_EXPO,
    SPRING_SNAP,
    riseItem,
    slideStagger,
} from "./MotionPrimitives";

/* ───────────────────────── 1. Champion Forecast Breakdown ("Kto przewidział mistrza?") ───────────────────────── */
export function ChampionForecastSlide({
    champion,
    predictions,
    members,
    viewerId,
}: {
    champion: { driver: string; team: string; color: string | null };
    predictions: SWChampPredictionRow[];
    members: Map<string, { name: string; avatar: string }>;
    viewerId: string | null;
}) {
    const reduced = useReducedMotion();
    const hits = predictions.filter(p => p.correct);
    const misses = predictions.filter(p => !p.correct);
    const maxOff = Math.max(1, ...misses.map(m => m.offBy ?? 0));

    return (
        <motion.div
            className="relative z-10 mx-auto flex h-full w-full max-w-md flex-col justify-start px-5 pb-16 pt-16"
            variants={slideStagger}
            initial="hidden"
            animate="visible"
        >
            <motion.h2
                variants={riseItem}
                className="font-f1-display text-[40px] font-black uppercase leading-[0.9] tracking-[-0.02em] text-white"
            >
                Kto <span className="text-amber-400">przewidział</span> mistrza?
            </motion.h2>

            {/* Champion reference pill */}
            <motion.div
                variants={riseItem}
                className="mt-2.5 flex items-center gap-2 rounded-xl border border-amber-400/25 bg-black/45 px-3 py-2"
            >
                <span
                    className="h-4 w-1.5 shrink-0 rounded-full"
                    style={{ backgroundColor: champion.color || "#FFB800" }}
                />
                <span className="text-xs font-bold text-white">{champion.driver}</span>
                <span className="font-f1-mono ml-auto text-[10px] font-extrabold uppercase tracking-wider text-amber-300 tabular-nums">
                    {hits.length} / {predictions.length} trafień
                </span>
            </motion.div>

            {/* Scrollable results list */}
            <div className="relative mt-3.5 min-h-0 flex-1">
                <div
                    className="summary-scroll -mx-1 h-full space-y-3 overflow-y-auto overscroll-contain px-1 pb-8"
                    data-scroll
                >
                    {/* Section A: Who guessed RIGHT */}
                    {hits.length > 0 ? (
                        <motion.div
                            variants={riseItem}
                            className="rounded-2xl border border-emerald-400/45 bg-emerald-500/14 p-3.5"
                        >
                            <div className="font-f1-mono flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-[0.2em] text-emerald-300">
                                <Check className="h-3.5 w-3.5" strokeWidth={3} />
                                Trafili w marcu · Mistrz na P1
                            </div>
                            <div className="mt-2.5 space-y-2">
                                {hits.map(row => {
                                    const m = members.get(row.userId);
                                    if (!m) return null;
                                    const isMe = row.userId === viewerId;
                                    return (
                                        <div
                                            key={row.userId}
                                            className={clsx(
                                                "flex items-center gap-2.5 rounded-xl px-2.5 py-2",
                                                isMe
                                                    ? "bg-white/15 ring-1 ring-emerald-300/60"
                                                    : "bg-black/35",
                                            )}
                                        >
                                            <DriverAvatar
                                                src={m.avatar}
                                                name={m.name}
                                                size={28}
                                                ring="ring-2 ring-emerald-400"
                                            />
                                            <div className="min-w-0 flex-1">
                                                <div className="flex items-center gap-1.5">
                                                    <span className="truncate text-sm font-extrabold text-white">
                                                        {m.name}
                                                    </span>
                                                    {isMe && (
                                                        <span className="font-f1-mono rounded bg-white px-1.5 py-0.5 text-[8px] font-black uppercase text-black">
                                                            Ty
                                                        </span>
                                                    )}
                                                </div>
                                                <div className="text-[11px] text-emerald-200/85">
                                                    Idealne wskazanie mistrza przed 1. GP
                                                </div>
                                            </div>
                                            <span className="font-f1-mono shrink-0 rounded-lg bg-emerald-400 px-2 py-1 text-[10px] font-black uppercase text-black">
                                                0 off
                                            </span>
                                        </div>
                                    );
                                })}
                            </div>
                        </motion.div>
                    ) : (
                        <motion.div
                            variants={riseItem}
                            className="rounded-2xl border border-amber-400/30 bg-amber-500/10 p-3.5 text-xs text-amber-100"
                        >
                            <span className="font-black text-amber-300">Zero trafień w dziesiątkę!</span>{" "}
                            Nikt z grupy nie obstawił {champion.driver} na 1. miejscu przed sezonem.
                        </motion.div>
                    )}

                    {/* Section B: How far OFF everyone else was */}
                    {misses.length > 0 && (
                        <div className="space-y-2">
                            <div className="font-f1-mono flex items-center justify-between px-1 text-[9px] font-bold uppercase tracking-[0.2em] text-amber-200/65">
                                <span>Reszta grupy (od najbliższych)</span>
                                <span>Ile off</span>
                            </div>

                            {misses.map((row, idx) => {
                                const m = members.get(row.userId);
                                if (!m) return null;
                                const isMe = row.userId === viewerId;
                                const off = row.offBy;
                                const barPct =
                                    off != null ? Math.max(12, Math.round((off / maxOff) * 100)) : 100;
                                const pillTone =
                                    off == null
                                        ? "bg-white/10 text-white/70"
                                        : off <= 2
                                          ? "bg-amber-400/20 text-amber-200 border border-amber-400/35"
                                          : off <= 5
                                            ? "bg-orange-500/20 text-orange-200 border border-orange-400/35"
                                            : "bg-rose-500/20 text-rose-200 border border-rose-400/35";
                                const barColor =
                                    off == null
                                        ? "#71717A"
                                        : off <= 2
                                          ? "#FBBF24"
                                          : off <= 5
                                            ? "#FB923C"
                                            : "#FB7185";

                                return (
                                    <motion.div
                                        key={row.userId}
                                        initial={reduced ? { opacity: 1 } : { opacity: 0, x: -14 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{
                                            duration: 0.4,
                                            delay: Math.min(0.15 + idx * 0.06, 0.55),
                                            ease: EASE_EXPO,
                                        }}
                                        className={clsx(
                                            "rounded-xl border p-3",
                                            isMe
                                                ? "border-amber-300/60 bg-white/[0.09]"
                                                : "border-white/10 bg-black/40",
                                        )}
                                    >
                                        <div className="flex items-center gap-2.5">
                                            <DriverAvatar src={m.avatar} name={m.name} size={28} />
                                            <div className="min-w-0 flex-1">
                                                <div className="flex items-center gap-1.5">
                                                    <span className="truncate text-sm font-bold text-white">
                                                        {m.name}
                                                    </span>
                                                    {isMe && (
                                                        <span className="font-f1-mono rounded bg-white px-1.5 py-0.5 text-[8px] font-black uppercase text-black">
                                                            Ty
                                                        </span>
                                                    )}
                                                </div>
                                                <div className="mt-0.5 flex flex-wrap items-center gap-x-2 text-[11px] text-white/65">
                                                    <span className="inline-flex items-center gap-1">
                                                        <span
                                                            className="h-2 w-2 rounded-full"
                                                            style={{
                                                                backgroundColor:
                                                                    row.predictedDriverColor || "#A1A1AA",
                                                            }}
                                                        />
                                                        Typ P1: <strong className="text-white/90">{row.predictedDriver}</strong>
                                                    </span>
                                                    {row.champPredictedAt != null && (
                                                        <span className="font-f1-mono text-[10px] text-amber-200/80">
                                                            · Mistrz na P{row.champPredictedAt}
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                            <span
                                                className={clsx(
                                                    "font-f1-mono shrink-0 rounded-lg px-2 py-1 text-[11px] font-extrabold tabular-nums",
                                                    pillTone,
                                                )}
                                            >
                                                {off != null ? `${off} poz. off` : "poza listą"}
                                            </span>
                                        </div>

                                        {/* Distance off bar */}
                                        <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-white/10">
                                            <motion.div
                                                className="h-full rounded-full"
                                                style={{ backgroundColor: barColor }}
                                                initial={{ width: reduced ? `${barPct}%` : 0 }}
                                                animate={{ width: `${barPct}%` }}
                                                transition={{
                                                    duration: 0.7,
                                                    delay: Math.min(0.2 + idx * 0.06, 0.6),
                                                    ease: EASE_EXPO,
                                                }}
                                            />
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>
                    )}
                </div>

                {/* Bottom scroll fade */}
                <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-8"
                    style={{
                        background:
                            "linear-gradient(to top, rgba(20, 12, 4, 0.92) 0%, rgba(20, 12, 4, 0) 100%)",
                    }}
                />
            </div>
        </motion.div>
    );
}

/* ───────────────────────── 2. Standings Race Replay Simulation ───────────────────────── */
type RaceRow = {
    userId: string;
    name: string;
    avatar: string;
    rank: number;
    prevRank: number;
    delta: number; // positive = climbed
    points: number;
    roundPoints: number;
    enteredTop3: boolean;
    tookLead: boolean;
};

export function StandingsRaceSimulationSlide({
    standings,
    roundMeta,
    viewerId,
    onContinue,
}: {
    standings: SWStanding[];
    roundMeta: { round: number; label: string }[];
    viewerId: string | null;
    onContinue: () => void;
}) {
    const reduced = useReducedMotion();
    const totalRounds = Math.min(
        roundMeta.length,
        standings[0]?.pointsHistory.length ?? 0,
    );

    const [step, setStep] = useState(reduced ? Math.max(0, totalRounds - 1) : 0);
    const [playing, setPlaying] = useState(!reduced);
    const [fast, setFast] = useState(false);

    const isFinished = step >= totalRounds - 1;
    const stepMs = fast ? 650 : 1250;

    // Controlled, unhurried simulation timer
    useEffect(() => {
        if (!playing || isFinished || totalRounds <= 1) return;
        const t = setTimeout(() => {
            setStep(s => Math.min(s + 1, totalRounds - 1));
        }, stepMs);
        return () => clearTimeout(t);
    }, [playing, step, isFinished, totalRounds, stepMs]);

    // Compute live rows for the current round
    const { rows, maxPts, headlineEvent } = useMemo(() => {
        if (!totalRounds || !standings.length) {
            return { rows: [] as RaceRow[], maxPts: 1, headlineEvent: null as { type: "lead" | "top3" | "climb"; text: string } | null };
        }
        const computed: RaceRow[] = standings.map(s => {
            const rank = s.rankHistory[step] ?? s.rank;
            const prevRank = step > 0 ? (s.rankHistory[step - 1] ?? rank) : rank;
            const points = s.pointsHistory[step] ?? s.points;
            const roundPoints = s.roundPointsHistory[step] ?? 0;
            const delta = prevRank - rank;
            return {
                userId: s.userId,
                name: s.name,
                avatar: s.avatar,
                rank,
                prevRank,
                delta,
                points,
                roundPoints,
                enteredTop3: step > 0 && rank <= 3 && prevRank > 3,
                tookLead: step > 0 && rank === 1 && prevRank > 1,
            };
        });

        computed.sort((a, b) => a.rank - b.rank || b.points - a.points || a.name.localeCompare(b.name));

        const maxPoints = Math.max(1, ...computed.map(r => r.points));

        let event: { type: "lead" | "top3" | "climb"; text: string } | null = null;
        const newLeader = computed.find(r => r.tookLead);
        const top3Newcomer = computed.find(r => r.enteredTop3);
        const bigClimber = [...computed].sort((a, b) => b.delta - a.delta)[0];

        if (newLeader) {
            event = {
                type: "lead",
                text: `Nowy lider: ${newLeader.name} (+${newLeader.delta} poz.)`,
            };
        } else if (top3Newcomer) {
            event = {
                type: "top3",
                text: `Awans do Top 3: ${top3Newcomer.name} (P${top3Newcomer.prevRank} → P${top3Newcomer.rank})`,
            };
        } else if (step > 0 && bigClimber && bigClimber.delta >= 2) {
            event = {
                type: "climb",
                text: `Największy skok: ${bigClimber.name} (+${bigClimber.delta} poz.)`,
            };
        }

        return { rows: computed, maxPts: maxPoints, headlineEvent: event };
    }, [standings, step, totalRounds]);

    if (totalRounds === 0) return null;

    const activeRound = roundMeta[step] ?? { round: step + 1, label: `Runda ${step + 1}` };
    const topCutoffIdx = Math.min(3, rows.length);

    return (
        <motion.div
            className="relative z-10 mx-auto flex h-full w-full max-w-md flex-col justify-start px-5 pb-16 pt-16"
            variants={slideStagger}
            initial="hidden"
            animate="visible"
            data-interactive
        >
            {/* Title + Live Round Counter */}
            <div className="flex items-end justify-between gap-2">
                <div>
                    <motion.h2
                        variants={riseItem}
                        className="font-f1-display text-[36px] font-black uppercase leading-[0.9] tracking-[-0.02em] text-white"
                    >
                        Wyścig o <span className="text-amber-400">tytuł</span>
                    </motion.h2>
                    <div className="font-f1-mono mt-1 flex items-center gap-2 text-xs font-bold text-white/85">
                        <span className="rounded bg-[#E60000] px-1.5 py-0.5 text-[10px] font-black text-white tabular-nums">
                            R{activeRound.round}/{totalRounds}
                        </span>
                        <span className="truncate">{activeRound.label}</span>
                    </div>
                </div>

                {/* Playback Controls */}
                <div className="flex shrink-0 items-center gap-1.5">
                    <button
                        type="button"
                        onClick={e => {
                            e.stopPropagation();
                            setFast(f => !f);
                        }}
                        aria-label="Zmień tempo symulacji"
                        className={clsx(
                            "font-f1-mono flex h-8 items-center gap-1 rounded-full border px-2.5 text-[10px] font-extrabold transition",
                            fast
                                ? "border-amber-300 bg-amber-300 text-black"
                                : "border-white/15 bg-black/45 text-white/80 hover:text-white",
                        )}
                    >
                        <FastForward className="h-3 w-3" /> {fast ? "2×" : "1×"}
                    </button>
                    <button
                        type="button"
                        onClick={e => {
                            e.stopPropagation();
                            if (isFinished) {
                                setStep(0);
                                setPlaying(true);
                            } else {
                                setPlaying(p => !p);
                            }
                        }}
                        aria-label={isFinished ? "Odtwórz ponownie" : playing ? "Wstrzymaj" : "Odtwórz"}
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/12 text-white transition hover:bg-white/25"
                    >
                        {isFinished ? (
                            <RotateCcw className="h-3.5 w-3.5" />
                        ) : playing ? (
                            <Pause className="h-3.5 w-3.5" />
                        ) : (
                            <Play className="h-3.5 w-3.5 fill-current" />
                        )}
                    </button>
                </div>
            </div>

            {/* Live Event Banner (Leader change / Top 3 entry / Finish) */}
            <div className="mt-2.5 min-h-[34px]">
                <AnimatePresence mode="wait">
                    {isFinished ? (
                        <motion.div
                            key="meta"
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            className="flex items-center justify-between gap-2 rounded-xl border border-amber-400/45 bg-amber-400/18 px-3 py-1.5"
                        >
                            <span className="font-f1-mono flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-amber-200">
                                <Flag className="h-3.5 w-3.5" /> Koniec sezonu · Tabela końcowa
                            </span>
                            <button
                                type="button"
                                onClick={e => {
                                    e.stopPropagation();
                                    onContinue();
                                }}
                                className="inline-flex items-center gap-1 rounded-lg bg-amber-400 px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-black transition hover:bg-amber-300"
                            >
                                Podium <ChevronRight className="h-3 w-3" />
                            </button>
                        </motion.div>
                    ) : headlineEvent ? (
                        <motion.div
                            key={`${step}-${headlineEvent.text}`}
                            initial={{ opacity: 0, scale: 0.96, y: 6 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={SPRING_SNAP}
                            className={clsx(
                                "font-f1-mono flex items-center gap-2 rounded-xl border px-3 py-1.5 text-[11px] font-extrabold",
                                headlineEvent.type === "lead"
                                    ? "border-amber-400/60 bg-amber-400/20 text-amber-200"
                                    : headlineEvent.type === "top3"
                                      ? "border-emerald-400/60 bg-emerald-500/20 text-emerald-200"
                                      : "border-sky-400/40 bg-sky-500/15 text-sky-200",
                            )}
                        >
                            {headlineEvent.type === "lead" ? (
                                <Crown className="h-3.5 w-3.5 shrink-0 text-amber-300" />
                            ) : headlineEvent.type === "top3" ? (
                                <Sparkles className="h-3.5 w-3.5 shrink-0 text-emerald-300" />
                            ) : (
                                <ArrowUp className="h-3.5 w-3.5 shrink-0 text-sky-300" />
                            )}
                            <span className="truncate">{headlineEvent.text}</span>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="steady"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="font-f1-mono flex items-center gap-2 rounded-xl border border-white/10 bg-black/35 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white/55"
                        >
                            <Trophy className="h-3.5 w-3.5 text-white/45" />
                            {step === 0
                                ? "Otwarcie sezonu — pierwsze punkty w tabeli"
                                : "Walka w tabeli bez zmian na szczycie"}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Live Reordering Bar-Chart Standings */}
            <div
                className="summary-scroll -mx-1 mt-2.5 flex-1 space-y-1.5 overflow-y-auto overscroll-contain px-1 pb-2"
                data-scroll
            >
                {rows.map((r, idx) => {
                    const isMe = r.userId === viewerId;
                    const isTop3 = r.rank <= 3;
                    const barWidth = Math.max(8, Math.round((r.points / maxPts) * 100));
                    const barColor =
                        r.rank === 1
                            ? "#FFB800"
                            : r.rank === 2
                              ? "#D4D4D8"
                              : r.rank === 3
                                ? "#F97316"
                                : isMe
                                  ? "#E60000"
                                  : "#64748B";

                    return (
                        <div key={r.userId}>
                            <motion.div
                                layout={!reduced}
                                transition={{ type: "spring", stiffness: 170, damping: 24 }}
                                className={clsx(
                                    "relative overflow-hidden rounded-xl border px-2.5 py-2 transition-colors duration-300",
                                    r.tookLead
                                        ? "border-amber-400 bg-amber-400/20 shadow-[0_0_24px_rgba(255,184,0,0.28)]"
                                        : r.enteredTop3
                                          ? "border-emerald-400 bg-emerald-500/20 shadow-[0_0_20px_rgba(16,185,129,0.25)]"
                                          : isMe
                                            ? "border-[#E60000]/75 bg-[#E60000]/16"
                                            : isTop3
                                              ? "border-white/18 bg-white/[0.07]"
                                              : "border-white/8 bg-black/40",
                                )}
                            >
                                {/* Animated background score bar */}
                                <motion.div
                                    className="pointer-events-none absolute inset-y-0 left-0 opacity-20"
                                    style={{ backgroundColor: barColor }}
                                    animate={{ width: `${barWidth}%` }}
                                    transition={{ duration: reduced ? 0 : 0.75, ease: EASE_EXPO }}
                                />

                                <div className="relative flex items-center gap-2">
                                    {/* Rank badge */}
                                    <span
                                        className={clsx(
                                            "font-f1-mono flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-[11px] font-black tabular-nums",
                                            r.rank === 1
                                                ? "bg-amber-400 text-black"
                                                : r.rank === 2
                                                  ? "bg-zinc-200 text-black"
                                                  : r.rank === 3
                                                    ? "bg-orange-500 text-white"
                                                    : "bg-white/10 text-white/75",
                                        )}
                                    >
                                        {r.rank}
                                    </span>

                                    <DriverAvatar src={r.avatar} name={r.name} size={24} />

                                    <div className="min-w-0 flex-1">
                                        <div className="flex items-center gap-1.5">
                                            <span
                                                className={clsx(
                                                    "truncate text-xs",
                                                    isTop3 || isMe ? "font-extrabold text-white" : "font-semibold text-white/80",
                                                )}
                                            >
                                                {r.name}
                                            </span>
                                            {r.tookLead && (
                                                <span className="font-f1-mono shrink-0 rounded bg-amber-300 px-1.5 py-0.5 text-[8px] font-black uppercase text-black">
                                                    Lider!
                                                </span>
                                            )}
                                            {!r.tookLead && r.enteredTop3 && (
                                                <span className="font-f1-mono shrink-0 rounded bg-emerald-400 px-1.5 py-0.5 text-[8px] font-black uppercase text-black">
                                                    Top 3!
                                                </span>
                                            )}
                                            {!r.tookLead && !r.enteredTop3 && isMe && (
                                                <span className="font-f1-mono shrink-0 rounded bg-white px-1 py-0.5 text-[8px] font-black uppercase text-black">
                                                    Ty
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    {/* Rank movement delta badge */}
                                    {r.delta !== 0 && (
                                        <motion.span
                                            key={`${r.userId}-${step}-delta`}
                                            initial={{ scale: 0.7, opacity: 0 }}
                                            animate={{ scale: 1, opacity: 1 }}
                                            className={clsx(
                                                "font-f1-mono inline-flex shrink-0 items-center gap-0.5 rounded-md px-1.5 py-0.5 text-[10px] font-black tabular-nums",
                                                r.delta > 0
                                                    ? "bg-emerald-500/25 text-emerald-300"
                                                    : "bg-rose-500/20 text-rose-300",
                                            )}
                                        >
                                            {r.delta > 0 ? (
                                                <ArrowUp className="h-2.5 w-2.5" strokeWidth={3} />
                                            ) : (
                                                <ArrowDown className="h-2.5 w-2.5" strokeWidth={3} />
                                            )}
                                            {Math.abs(r.delta)}
                                        </motion.span>
                                    )}

                                    {/* Round gain + cumulative points */}
                                    <div className="text-right">
                                        <div className="font-f1-mono text-xs font-black text-white tabular-nums">
                                            {r.points}
                                        </div>
                                        {r.roundPoints > 0 && (
                                            <div className="font-f1-mono text-[9px] font-bold text-emerald-300/85 tabular-nums">
                                                +{r.roundPoints}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </motion.div>

                            {/* Visual Top 3 cutoff line */}
                            {idx === topCutoffIdx - 1 && rows.length > 3 && (
                                <div className="my-1.5 flex items-center gap-2 px-1">
                                    <span className="h-px flex-1 bg-amber-400/30" />
                                    <span className="font-f1-mono text-[8px] font-extrabold uppercase tracking-[0.22em] text-amber-300/75">
                                        Top 3
                                    </span>
                                    <span className="h-px flex-1 bg-amber-400/30" />
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>

            {/* Interactive Round Scrubber */}
            <div className="mt-2 rounded-xl border border-white/10 bg-black/45 px-3 py-2">
                <div className="flex items-center gap-2.5">
                    <span className="font-f1-mono text-[9px] font-bold text-white/55 tabular-nums">
                        R1
                    </span>
                    <input
                        type="range"
                        min={0}
                        max={Math.max(0, totalRounds - 1)}
                        value={step}
                        aria-label="Przewiń rundę symulacji"
                        onChange={e => {
                            setPlaying(false);
                            setStep(Number(e.target.value));
                        }}
                        className="h-1.5 flex-1 cursor-pointer accent-[#E60000]"
                    />
                    <span className="font-f1-mono text-[9px] font-bold text-white/55 tabular-nums">
                        R{totalRounds}
                    </span>
                </div>
            </div>
        </motion.div>
    );
}

/* ───────────────────────── 3. Full User Season Prediction vs Reality (All Drivers + Diffs) ───────────────────────── */
export function MySeasonPredictionSlide({
    year,
    prediction,
    extras,
}: {
    year: number;
    prediction: NonNullable<SWPersonal["seasonPrediction"]>;
    extras: SWPersonal["seasonExtras"];
}) {
    const reduced = useReducedMotion();

    return (
        <motion.div
            className="relative z-10 mx-auto flex h-full w-full max-w-md flex-col justify-start px-5 pb-16 pt-16"
            variants={slideStagger}
            initial="hidden"
            animate="visible"
        >
            <motion.h2
                variants={riseItem}
                className="font-f1-display text-[36px] font-black uppercase leading-[0.92] tracking-[-0.02em] text-white"
            >
                Twój ranking <span className="text-amber-400">przed sezonem</span>
            </motion.h2>

            {/* Summary KPI Strip */}
            <motion.div
                variants={riseItem}
                className="mt-2.5 grid grid-cols-3 gap-2 rounded-xl border border-white/12 bg-black/45 p-2.5 text-center"
            >
                <div>
                    <div className="font-f1-display text-2xl font-black leading-none text-emerald-300 tabular-nums">
                        {prediction.exact}
                    </div>
                    <div className="font-f1-mono mt-0.5 text-[9px] font-bold uppercase tracking-wider text-white/55">
                        Dokładne
                    </div>
                </div>
                <div>
                    <div className="font-f1-display text-2xl font-black leading-none text-amber-300 tabular-nums">
                        ±{prediction.avgError}
                    </div>
                    <div className="font-f1-mono mt-0.5 text-[9px] font-bold uppercase tracking-wider text-white/55">
                        Śr. różnica
                    </div>
                </div>
                <div>
                    <div className="font-f1-display text-2xl font-black leading-none text-white tabular-nums">
                        P{prediction.rankInGroup}
                    </div>
                    <div className="font-f1-mono mt-0.5 text-[9px] font-bold uppercase tracking-wider text-white/55">
                        W grupie
                    </div>
                </div>
            </motion.div>

            {/* Column Header */}
            <div className="font-f1-mono mt-3 flex items-center gap-2 px-3 text-[9px] font-bold uppercase tracking-[0.18em] text-white/50">
                <span className="w-7">Typ</span>
                <span className="flex-1">Kierowca</span>
                <span className="w-12 text-center">Wynik</span>
                <span className="w-16 text-right">Różnica</span>
            </div>

            {/* Full Scrollable Driver Diff List */}
            <div className="relative mt-1.5 min-h-0 flex-1">
                <div
                    className="summary-scroll -mx-1 h-full space-y-1.5 overflow-y-auto overscroll-contain px-1 pb-8"
                    data-scroll
                >
                    {prediction.full.map((row, idx) => {
                        const absDiff = row.diff == null ? null : Math.abs(row.diff);
                        const exact = absDiff === 0;
                        const close = absDiff != null && absDiff <= 2 && !exact;
                        const far = absDiff != null && absDiff >= 5;

                        // diff = actualPos - predictedPos: negative means finished HIGHER (better) than predicted
                        const diffLabel =
                            row.diff == null
                                ? "—"
                                : exact
                                  ? "0 ✓"
                                  : row.diff < 0
                                    ? `▲ ${Math.abs(row.diff)}`
                                    : `▼ ${row.diff}`;

                        return (
                            <motion.div
                                key={`${row.pos}-${row.driver}`}
                                initial={reduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{
                                    duration: 0.3,
                                    delay: Math.min(idx * 0.028, 0.35),
                                    ease: EASE_EXPO,
                                }}
                                className={clsx(
                                    "flex items-center gap-2 rounded-xl border px-3 py-2",
                                    exact
                                        ? "border-emerald-400/50 bg-emerald-500/16"
                                        : close
                                          ? "border-amber-400/25 bg-amber-400/[0.06]"
                                          : "border-white/10 bg-black/40",
                                )}
                            >
                                <span className="font-f1-mono w-7 shrink-0 text-xs font-extrabold text-amber-300/85 tabular-nums">
                                    P{row.pos}
                                </span>
                                <span
                                    className="h-4 w-1 shrink-0 rounded-full"
                                    style={{ backgroundColor: row.color || "#9CA3AF" }}
                                />
                                <span className="min-w-0 flex-1 truncate text-xs font-bold text-white">
                                    {row.driver}
                                </span>
                                <span className="font-f1-mono w-12 shrink-0 text-center text-xs font-extrabold text-white/85 tabular-nums">
                                    {row.actualPos == null ? "—" : `P${row.actualPos}`}
                                </span>
                                <span
                                    className={clsx(
                                        "font-f1-mono w-16 shrink-0 rounded-md px-1.5 py-0.5 text-center text-[10px] font-extrabold tabular-nums",
                                        exact
                                            ? "bg-emerald-400 text-black"
                                            : close
                                              ? "bg-amber-400/20 text-amber-200"
                                              : far
                                                ? "bg-rose-500/20 text-rose-200"
                                                : "bg-white/10 text-white/75",
                                    )}
                                    title={
                                        row.diff == null
                                            ? undefined
                                            : exact
                                              ? "Dokładne trafienie"
                                              : row.diff < 0
                                                ? `Skończył ${Math.abs(row.diff)} poz. wyżej niż typowałeś`
                                                : `Skończył ${row.diff} poz. niżej niż typowałeś`
                                    }
                                >
                                    {diffLabel}
                                </span>
                            </motion.div>
                        );
                    })}

                    {/* Season Extras inside scroll footer */}
                    {extras.length > 0 && (
                        <div className="mt-3 space-y-1.5 rounded-xl border border-white/10 bg-black/45 p-3">
                            <div className="font-f1-mono text-[9px] font-bold uppercase tracking-[0.2em] text-amber-200/70">
                                Dodatkowe typy sezonu {year}
                            </div>
                            {extras.map(e => (
                                <div key={e.label} className="flex items-center justify-between gap-2 text-xs">
                                    <span className="truncate text-white/70">{e.label}</span>
                                    <span
                                        className={clsx(
                                            "inline-flex shrink-0 items-center gap-1 font-bold",
                                            e.correct ? "text-emerald-300" : "text-white/50",
                                        )}
                                    >
                                        {e.correct ? "✓" : "✗"} {e.predicted}
                                    </span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Bottom scroll fade */}
                <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-8"
                    style={{
                        background:
                            "linear-gradient(to top, rgba(20, 12, 4, 0.92) 0%, rgba(20, 12, 4, 0) 100%)",
                    }}
                />
            </div>
        </motion.div>
    );
}

/* ───────────────────────── 4. Separate Group Leaderboard for Pre-Season Predictions ───────────────────────── */
export function SeasonPredictionRankingSlide({
    year,
    standings,
    viewerId,
}: {
    year: number;
    standings: SWSeasonPredStanding[];
    viewerId: string | null;
}) {
    const reduced = useReducedMotion();
    const maxScore = Math.max(1, standings[0]?.score ?? 1);
    const podium = standings.slice(0, 3);
    const podiumOrder = [podium[1], podium[0], podium[2]].filter(Boolean);

    return (
        <motion.div
            className="relative z-10 mx-auto flex h-full w-full max-w-md flex-col justify-start px-5 pb-16 pt-16"
            variants={slideStagger}
            initial="hidden"
            animate="visible"
        >
            <motion.h2
                variants={riseItem}
                className="font-f1-display text-[38px] font-black uppercase leading-[0.9] tracking-[-0.02em] text-white"
            >
                Ranking <span className="text-sky-400">przewidywań</span> {year}
            </motion.h2>

            <motion.p variants={riseItem} className="mt-1.5 text-xs text-sky-100/75">
                Osobna tabela za trafność rankingu kierowców ustawionego przed sezonem
            </motion.p>

            {/* Compact Top 3 Podium Cards */}
            {podiumOrder.length >= 2 && (
                <div className="mt-4 grid grid-cols-3 items-end gap-2">
                    {podiumOrder.map(s => {
                        const isFirst = s.rank === 1;
                        const isMe = s.userId === viewerId;
                        return (
                            <motion.div
                                key={s.userId}
                                variants={riseItem}
                                className={clsx(
                                    "flex flex-col items-center rounded-2xl border p-2.5 text-center",
                                    isFirst
                                        ? "border-amber-400/55 bg-amber-400/14 pb-3.5"
                                        : isMe
                                          ? "border-sky-400/55 bg-sky-500/15"
                                          : "border-white/12 bg-black/40",
                                )}
                            >
                                <span
                                    className={clsx(
                                        "font-f1-mono mb-1.5 rounded-full px-2 py-0.5 text-[9px] font-black",
                                        s.rank === 1
                                            ? "bg-amber-400 text-black"
                                            : s.rank === 2
                                              ? "bg-zinc-200 text-black"
                                              : "bg-orange-500 text-white",
                                    )}
                                >
                                    P{s.rank}
                                </span>
                                <DriverAvatar
                                    src={s.avatar}
                                    name={s.name}
                                    size={isFirst ? 44 : 36}
                                    ring={isFirst ? "ring-2 ring-amber-400" : "ring-1 ring-white/30"}
                                />
                                <div className="mt-1.5 w-full truncate text-xs font-extrabold text-white">
                                    {s.name}
                                </div>
                                <div className="font-f1-mono text-xs font-black text-sky-300 tabular-nums">
                                    {s.score} pkt
                                </div>
                                <div className="font-f1-mono text-[9px] text-white/60 tabular-nums">
                                    ±{s.avgError} poz.
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            )}

            {/* Full Scrollable Pre-Season Prediction Leaderboard */}
            <div className="relative mt-3.5 min-h-0 flex-1">
                <div
                    className="summary-scroll -mx-1 h-full space-y-2 overflow-y-auto overscroll-contain px-1 pb-8"
                    data-scroll
                >
                    {standings.map((s, idx) => {
                        const isMe = s.userId === viewerId;
                        const barPct = Math.max(10, Math.round((s.score / maxScore) * 100));
                        return (
                            <motion.div
                                key={s.userId}
                                initial={reduced ? { opacity: 1 } : { opacity: 0, x: -12 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{
                                    duration: 0.35,
                                    delay: Math.min(idx * 0.05, 0.4),
                                    ease: EASE_EXPO,
                                }}
                                className={clsx(
                                    "rounded-xl border p-2.5",
                                    isMe
                                        ? "border-sky-400/70 bg-sky-500/18"
                                        : "border-white/10 bg-black/40",
                                )}
                            >
                                <div className="flex items-center gap-2.5">
                                    <span
                                        className={clsx(
                                            "font-f1-mono flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-[11px] font-black tabular-nums",
                                            s.rank === 1
                                                ? "bg-amber-400 text-black"
                                                : s.rank === 2
                                                  ? "bg-zinc-200 text-black"
                                                  : s.rank === 3
                                                    ? "bg-orange-500 text-white"
                                                    : "bg-white/10 text-white/75",
                                        )}
                                    >
                                        {s.rank}
                                    </span>
                                    <DriverAvatar src={s.avatar} name={s.name} size={26} />
                                    <div className="min-w-0 flex-1">
                                        <div className="flex items-center gap-1.5">
                                            <span className="truncate text-xs font-extrabold text-white">
                                                {s.name}
                                            </span>
                                            {isMe && (
                                                <span className="font-f1-mono rounded bg-white px-1.5 py-0.5 text-[8px] font-black uppercase text-black">
                                                    Ty
                                                </span>
                                            )}
                                            {s.championCorrect && (
                                                <span
                                                    className="font-f1-mono inline-flex items-center gap-0.5 rounded bg-emerald-400/20 px-1.5 py-0.5 text-[8px] font-bold text-emerald-300"
                                                    title="Trafiony mistrz świata"
                                                >
                                                    <Check className="h-2.5 w-2.5" /> Mistrz
                                                </span>
                                            )}
                                        </div>
                                        <div className="font-f1-mono mt-0.5 text-[10px] text-white/60 tabular-nums">
                                            {s.exact} dokładnych · {s.close} w ±2 · śr. ±{s.avgError} poz.
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="font-f1-mono text-sm font-black text-white tabular-nums">
                                            {s.score}
                                        </div>
                                        <div className="font-f1-mono text-[9px] text-white/45">pkt</div>
                                    </div>
                                </div>
                                <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-white/10">
                                    <motion.div
                                        className="h-full rounded-full"
                                        style={{
                                            backgroundColor: s.rank === 1 ? "#FFB800" : "#00C8FF",
                                            opacity: s.rank <= 3 ? 0.9 : 0.5,
                                        }}
                                        initial={{ width: reduced ? `${barPct}%` : 0 }}
                                        animate={{ width: `${barPct}%` }}
                                        transition={{
                                            duration: 0.7,
                                            delay: Math.min(idx * 0.05, 0.35),
                                            ease: EASE_EXPO,
                                        }}
                                    />
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
                <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-8"
                    style={{
                        background:
                            "linear-gradient(to top, rgba(4, 15, 29, 0.92) 0%, rgba(4, 15, 29, 0) 100%)",
                    }}
                />
            </div>
        </motion.div>
    );
}
