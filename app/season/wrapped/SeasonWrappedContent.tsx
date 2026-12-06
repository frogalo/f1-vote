"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
    ArrowDownRight,
    ArrowUpRight,
    Check,
    ChevronLeft,
    ChevronRight,
    Crown,
    Flag,
    Flame,
    Handshake,
    Pause,
    Play,
    RotateCcw,
    ShieldAlert,
    Snowflake,
    Trophy,
    X,
} from "lucide-react";
import { clsx } from "clsx";
import { getSeasonWrappedData, type SeasonWrappedResult } from "@/app/actions/seasonWrapped";
import type { SWAward, SeasonWrappedData } from "@/lib/seasonWrapped";
import {
    AwardBadgeIcon,
    ConfettiBurst,
    DriverAvatar,
    EASE_EXPO,
    OdometerCounter,
    RadialGauge,
    SPRING_SNAP,
    SlideStageBackdrop,
    StartingLightsGantry,
    TONE_STYLES,
    TelemetryRankChart,
    maskHeadline,
    punchItem,
    riseItem,
    slideStagger,
    type BackdropTheme,
} from "./components/MotionPrimitives";
import {
    AwardsDeckShowcase,
    PersonaPassCard,
    QuizSlideContent,
    ShareCardFinale,
} from "./components/InteractiveSlides";

/* ───────────────────────── Slide Types ───────────────────────── */
type TransitionMode = "sweep" | "zoom" | "rise";

type SlideActions = { goNext: () => void; replay: () => void };

type SlideDef = {
    key: string;
    label: string;
    theme: BackdropTheme;
    watermark?: string;
    durationMs: number | null; // null = manual advance (interactive/scrollable)
    transitionMode?: TransitionMode;
    confetti?: "soft" | "intense";
    render: (actions: SlideActions) => React.ReactNode;
};

/* ───────────────────────── Shared Slide Shell ───────────────────────── */
function SlideContainer({
    children,
    className,
}: {
    children: React.ReactNode;
    className?: string;
}) {
    return (
        <motion.div
            className={clsx(
                "relative z-10 mx-auto flex h-full w-full max-w-md flex-col justify-center px-6 pb-16 pt-16",
                className,
            )}
            variants={slideStagger}
            initial="hidden"
            animate="visible"
        >
            {children}
        </motion.div>
    );
}

function GalaAwardRow({
    award,
    members,
    highlight,
}: {
    award: SWAward;
    members: Map<string, { name: string; avatar: string }>;
    highlight?: string | null;
}) {
    const tone = TONE_STYLES[award.tone];
    const mine = highlight ? award.winners.includes(highlight) : false;

    return (
        <motion.div
            variants={riseItem}
            className={clsx(
                "relative overflow-hidden rounded-2xl border p-3.5",
                tone.bg,
                mine ? "border-white/65 ring-1 ring-white/35" : tone.border,
            )}
        >
            <div className="flex items-start gap-3">
                <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-black/40"
                    style={{ color: tone.accent }}
                >
                    <AwardBadgeIcon awardId={award.id} className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                        <div className={clsx("font-f1-display text-xl font-black uppercase leading-none", tone.text)}>
                            {award.title}
                        </div>
                        {mine && (
                            <span className="font-f1-mono shrink-0 rounded-full bg-white px-2 py-0.5 text-[9px] font-extrabold uppercase text-black">
                                Twoje
                            </span>
                        )}
                    </div>
                    <div className="font-f1-mono mt-1 text-xs font-bold text-white">{award.value}</div>
                    <div className="mt-2 flex flex-wrap items-center gap-1.5">
                        {award.winners.map(id => {
                            const m = members.get(id);
                            if (!m) return null;
                            return (
                                <span
                                    key={id}
                                    className={clsx(
                                        "inline-flex items-center gap-1.5 rounded-full py-0.5 pl-0.5 pr-2.5 text-[11px] font-bold",
                                        id === highlight ? "bg-white text-black" : "bg-black/45 text-white",
                                    )}
                                >
                                    <DriverAvatar src={m.avatar} name={m.name} size={18} />
                                    {m.name}
                                </span>
                            );
                        })}
                    </div>
                </div>
            </div>
        </motion.div>
    );
}

/* ───────────────────────── Slide Builder ───────────────────────── */
function buildSlides(data: SeasonWrappedData, viewerName: string | null): SlideDef[] {
    const { group, me, awards, standings, quiz } = data;
    const members = new Map(data.members.map(m => [m.id, m]));
    const myAwards = me ? awards.filter(a => me.awardIds.includes(a.id)) : [];
    const champ = group.actualStandings[0];
    const slides: SlideDef[] = [];

    /* 1. INTRO — 5 Red Lights Out Sequence (Zero "Wrapped") */
    slides.push({
        key: "intro",
        label: "Start",
        theme: "gantry",
        watermark: String(data.year),
        durationMs: 7500,
        transitionMode: "zoom",
        render: ({ goNext }) => (
            <SlideContainer className="items-center text-center">
                <motion.div variants={punchItem} className="mb-7">
                    <StartingLightsGantry />
                </motion.div>

                <div className="overflow-hidden">
                    <motion.h1
                        variants={maskHeadline}
                        className="font-f1-display text-[88px] font-black italic leading-[0.84] tracking-[-0.03em] text-white sm:text-[96px]"
                    >
                        {data.year}
                    </motion.h1>
                </div>

                <motion.div
                    variants={riseItem}
                    className="mt-2.5 flex items-center justify-center gap-2.5"
                >
                    <span className="h-[2px] w-7 bg-[#E60000]" />
                    <span className="font-f1-display text-2xl font-black uppercase tracking-[0.16em] text-[#FF3B3B]">
                        Podsumowanie Sezonu
                    </span>
                    <span className="h-[2px] w-7 bg-[#E60000]" />
                </motion.div>

                <motion.p variants={riseItem} className="mt-5 max-w-[290px] text-sm leading-relaxed text-zinc-300">
                    {viewerName ? `${viewerName}, flaga w szachownicę opadła.` : "Flaga w szachownicę opadła."}{" "}
                    <span className="font-bold text-white">{group.roundsCount} wyścigów</span>
                    {group.sprintsCount > 0 ? `, ${group.sprintsCount} sprintów` : ""} i{" "}
                    <span className="font-bold text-white">{group.membersCount} graczy</span> na starcie.
                </motion.p>

                <motion.button
                    type="button"
                    variants={riseItem}
                    onClick={e => {
                        e.stopPropagation();
                        goNext();
                    }}
                    className="mt-9 inline-flex items-center gap-2 rounded-full bg-[#E60000] px-6 py-3 text-xs font-black uppercase tracking-[0.18em] text-white shadow-[0_12px_28px_rgba(230,0,0,0.45)] transition hover:bg-[#ff1919] active:scale-95"
                >
                    Wjeżdżamy na tor
                    <motion.span
                        animate={{ x: [0, 5, 0] }}
                        transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
                    >
                        <ChevronRight className="h-4 w-4" strokeWidth={2.8} />
                    </motion.span>
                </motion.button>
            </SlideContainer>
        ),
    });

    /* 2. GROUP NUMBERS — Asymmetric Editorial Telemetry (No 2x2 Grid!) */
    slides.push({
        key: "group-numbers",
        label: "Liczby",
        theme: "telemetry",
        watermark: "TELEMETRIA",
        durationMs: 8000,
        transitionMode: "sweep",
        render: () => {
            const rows = [
                {
                    label: "Zdobyte punkty grupy",
                    val: group.totalPoints,
                    sub: "łącznie we wszystkich rundach",
                    barPct: 92,
                    color: "#00C8FF",
                    delay: 180,
                },
                {
                    label: "Idealne trafienia",
                    val: group.totalPerfects,
                    sub: "pozycja trafiona co do joty",
                    barPct: Math.min(95, Math.max(24, Math.round((group.totalPerfects / Math.max(1, group.totalVotesCast)) * 320))),
                    color: "#38BDF8",
                    delay: 320,
                },
                {
                    label: "Średnio na Grand Prix",
                    val: group.avgPerRace,
                    sub: "punktów na jednego gracza",
                    barPct: Math.min(90, Math.max(30, Math.round(group.avgPerRace * 1.4))),
                    color: "#34D399",
                    delay: 460,
                },
            ];

            return (
                <SlideContainer>
                    <motion.h2
                        variants={riseItem}
                        className="font-f1-display text-[44px] font-black uppercase leading-[0.9] tracking-[-0.02em] text-white"
                    >
                        Razem zrobiliśmy <span className="text-sky-400">sporo hałasu</span>
                    </motion.h2>

                    {/* Hero Focal Metric */}
                    <motion.div
                        variants={punchItem}
                        className="mt-6 rounded-2xl border border-sky-400/25 bg-sky-400/[0.08] p-5"
                    >
                        <div className="font-f1-mono text-[10px] font-bold uppercase tracking-[0.22em] text-sky-200/80">
                            Oddane typy pozycji kierowców
                        </div>
                        <div className="font-f1-display mt-1 text-[68px] font-black italic leading-[0.88] tracking-[-0.03em] text-white sm:text-[76px]">
                            <OdometerCounter to={group.totalVotesCast} duration={1700} />
                        </div>
                    </motion.div>

                    {/* Proportional Telemetry Rows */}
                    <div className="mt-5 space-y-4">
                        {rows.map((row, idx) => (
                            <motion.div key={row.label} variants={riseItem}>
                                <div className="flex items-baseline justify-between gap-2">
                                    <div>
                                        <div className="text-sm font-bold text-white">{row.label}</div>
                                        <div className="text-[11px] text-sky-100/60">{row.sub}</div>
                                    </div>
                                    <div className="font-f1-display text-3xl font-black leading-none text-white tabular-nums">
                                        <OdometerCounter to={row.val} delay={row.delay} duration={1300} />
                                    </div>
                                </div>
                                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                                    <motion.div
                                        className="h-full rounded-full"
                                        style={{ backgroundColor: row.color }}
                                        initial={{ width: 0 }}
                                        animate={{ width: `${row.barPct}%` }}
                                        transition={{ duration: 0.95, delay: 0.3 + idx * 0.14, ease: EASE_EXPO }}
                                    />
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Live Ticker Strip */}
                    <div className="mt-6 overflow-hidden border-y border-white/10 py-2">
                        <div className="animate-marquee font-f1-mono flex w-max gap-6 whitespace-nowrap text-[10px] font-bold uppercase tracking-[0.22em] text-sky-300/75">
                            <span>SEZON {data.year}</span>
                            <span>·</span>
                            <span>{group.roundsCount} GRAND PRIX</span>
                            <span>·</span>
                            <span>{group.sprintsCount} SPRINTÓW</span>
                            <span>·</span>
                            <span>{group.membersCount} GRACZY</span>
                            <span>·</span>
                            <span>SEZON {data.year}</span>
                            <span>·</span>
                            <span>{group.roundsCount} GRAND PRIX</span>
                            <span>·</span>
                            <span>{group.sprintsCount} SPRINTÓW</span>
                            <span>·</span>
                            <span>{group.membersCount} GRACZY</span>
                        </div>
                    </div>
                </SlideContainer>
            );
        },
    });

    /* 3. REAL WORLD CHAMPION — Spotlight Championship Poster */
    if (champ) {
        const champColor = champ.color || "#FFB800";
        const predictPct = Math.round((group.championPickedBy / Math.max(1, group.membersCount)) * 100);
        const champLast = champ.driver.split(" ").slice(-1)[0] || champ.driver;

        slides.push({
            key: "real-champ",
            label: "Mistrz F1",
            theme: "championship",
            watermark: champLast.toUpperCase(),
            durationMs: 8500,
            transitionMode: "zoom",
            render: () => (
                <SlideContainer className="items-center text-center">
                    <motion.div
                        variants={punchItem}
                        className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-amber-400/40 bg-amber-400/15 text-amber-300 shadow-[0_14px_34px_rgba(255,184,0,0.25)]"
                    >
                        <Trophy className="h-8 w-8" strokeWidth={2.2} />
                    </motion.div>

                    <motion.div
                        variants={riseItem}
                        className="font-f1-mono text-[11px] font-bold uppercase tracking-[0.24em] text-amber-300"
                    >
                        Mistrz Świata {data.year}
                    </motion.div>

                    <div className="mt-1 overflow-hidden">
                        <motion.h2
                            variants={maskHeadline}
                            className="font-f1-display text-[48px] font-black italic uppercase leading-[0.9] tracking-[-0.02em] text-white sm:text-[56px]"
                        >
                            {champ.driver}
                        </motion.h2>
                    </div>

                    <motion.div
                        variants={riseItem}
                        className="mt-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/45 px-3.5 py-1.5"
                    >
                        <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: champColor }} />
                        <span className="text-xs font-bold text-white">{champ.team}</span>
                        <span className="font-f1-mono text-xs font-extrabold text-amber-300 tabular-nums">
                            {champ.points} pkt
                        </span>
                        <span className="font-f1-mono text-[11px] text-amber-100/70 tabular-nums">
                            · {champ.wins} {champ.wins === 1 ? "wygrana" : "wygranych"}
                        </span>
                    </motion.div>

                    {/* P2 & P3 Timing Tower */}
                    <div className="mt-7 w-full space-y-2 text-left">
                        {group.actualStandings.slice(1, 3).map((d, i) => (
                            <motion.div
                                key={d.driver}
                                variants={riseItem}
                                className="flex items-center gap-3 rounded-xl border border-white/12 bg-black/40 px-4 py-2.5"
                            >
                                <span className="font-f1-mono w-7 text-xs font-extrabold text-amber-200/70">
                                    P{i + 2}
                                </span>
                                <span
                                    className="h-4 w-1 rounded-full"
                                    style={{ backgroundColor: d.color || "#9CA3AF" }}
                                />
                                <div className="min-w-0 flex-1">
                                    <div className="truncate text-sm font-bold text-white">{d.driver}</div>
                                    <div className="text-[11px] text-white/55">{d.team}</div>
                                </div>
                                <span className="font-f1-mono text-sm font-extrabold text-white tabular-nums">
                                    {d.points}
                                </span>
                            </motion.div>
                        ))}
                    </div>

                    {/* Group Pre-Season Forecast Accuracy Bar */}
                    <motion.div
                        variants={riseItem}
                        className="mt-6 w-full rounded-xl border border-amber-400/20 bg-amber-400/[0.06] p-3.5 text-left"
                    >
                        <div className="flex items-center justify-between text-xs">
                            <span className="text-amber-100/80">
                                {group.championPickedBy > 0
                                    ? `Przewidziało to ${group.championPickedBy} z ${group.membersCount} graczy`
                                    : "Nikt nie postawił na niego przed sezonem"}
                            </span>
                            <span className="font-f1-mono font-extrabold text-amber-300 tabular-nums">
                                {predictPct}%
                            </span>
                        </div>
                        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                            <motion.div
                                className="h-full rounded-full bg-amber-400"
                                initial={{ width: 0 }}
                                animate={{ width: `${Math.max(4, predictPct)}%` }}
                                transition={{ duration: 1, delay: 0.55, ease: EASE_EXPO }}
                            />
                        </div>
                    </motion.div>
                </SlideContainer>
            ),
        });
    }

    /* 4. CROWD FAVORITES & SURPRISES — Qualifying Bar Race */
    slides.push({
        key: "group-picks",
        label: "Faworyci",
        theme: "qualifying",
        watermark: "POLE P1",
        durationMs: 8500,
        transitionMode: "sweep",
        render: () => {
            const topPicks = group.topP1Picks.length
                ? group.topP1Picks
                : group.mostPickedWinner
                  ? [group.mostPickedWinner]
                  : [];

            return (
                <SlideContainer>
                    <motion.h2
                        variants={riseItem}
                        className="font-f1-display text-[44px] font-black uppercase leading-[0.9] tracking-[-0.02em] text-white"
                    >
                        Na kogo <span className="text-purple-400">stawialiśmy</span> najczęściej
                    </motion.h2>

                    {/* Top 3 P1 Picks Bar Race */}
                    {topPicks.length > 0 && (
                        <div className="mt-6 space-y-3.5">
                            {topPicks.map((pick, idx) => {
                                const barColor = pick.color || (idx === 0 ? "#E60000" : "#A855F7");
                                return (
                                    <motion.div key={pick.driver} variants={riseItem}>
                                        <div className="flex items-baseline justify-between gap-2">
                                            <div className="flex items-baseline gap-2.5">
                                                <span className="font-f1-mono text-xs font-extrabold text-purple-300/75">
                                                    0{idx + 1}
                                                </span>
                                                <span
                                                    className={clsx(
                                                        "font-f1-display font-black uppercase leading-none text-white",
                                                        idx === 0 ? "text-3xl" : "text-2xl text-white/90",
                                                    )}
                                                >
                                                    {pick.driver}
                                                </span>
                                            </div>
                                            <span className="font-f1-mono text-xs font-extrabold text-purple-200 tabular-nums">
                                                {pick.count}× · {pick.percent}%
                                            </span>
                                        </div>
                                        <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-white/10">
                                            <motion.div
                                                className="h-full rounded-full"
                                                style={{ backgroundColor: barColor }}
                                                initial={{ width: 0 }}
                                                animate={{ width: `${Math.max(8, pick.percent)}%` }}
                                                transition={{ duration: 1.05, delay: 0.35 + idx * 0.14, ease: EASE_EXPO }}
                                            />
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>
                    )}

                    {/* Under- & Overrated Split */}
                    {(group.underrated || group.overrated) && (
                        <div className="mt-6 grid grid-cols-2 gap-2.5">
                            {group.underrated && (
                                <motion.div
                                    variants={riseItem}
                                    className="rounded-2xl border border-emerald-400/25 bg-emerald-500/10 p-3.5"
                                >
                                    <div className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-emerald-300">
                                        <ArrowUpRight className="h-3.5 w-3.5" /> Niedoceniany
                                    </div>
                                    <div className="font-f1-display mt-1.5 text-2xl font-black uppercase leading-none text-white">
                                        {group.underrated.driver}
                                    </div>
                                    <div className="mt-1 text-[11px] text-emerald-100/75">
                                        śr. +{group.underrated.diff} poz. lepiej
                                    </div>
                                </motion.div>
                            )}
                            {group.overrated && (
                                <motion.div
                                    variants={riseItem}
                                    className="rounded-2xl border border-rose-400/25 bg-rose-500/10 p-3.5"
                                >
                                    <div className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-rose-300">
                                        <ArrowDownRight className="h-3.5 w-3.5" /> Przeceniany
                                    </div>
                                    <div className="font-f1-display mt-1.5 text-2xl font-black uppercase leading-none text-white">
                                        {group.overrated.driver}
                                    </div>
                                    <div className="mt-1 text-[11px] text-rose-100/75">
                                        śr. −{group.overrated.diff} poz. gorzej
                                    </div>
                                </motion.div>
                            )}
                        </div>
                    )}

                    {/* Hardest / Easiest GP Strip */}
                    {(group.hardestRace || group.easiestRace) && (
                        <motion.div
                            variants={riseItem}
                            className="mt-3 flex flex-wrap gap-2"
                        >
                            {group.hardestRace && (
                                <div className="flex flex-1 items-center justify-between rounded-xl border border-white/10 bg-black/35 px-3 py-2">
                                    <div>
                                        <div className="font-f1-mono text-[9px] font-bold uppercase tracking-wider text-purple-200/70">
                                            Najtrudniejszy GP
                                        </div>
                                        <div className="text-xs font-bold text-white">{group.hardestRace.label}</div>
                                    </div>
                                    <span className="font-f1-mono text-xs font-extrabold text-rose-300 tabular-nums">
                                        {group.hardestRace.avg}
                                    </span>
                                </div>
                            )}
                            {group.easiestRace && (
                                <div className="flex flex-1 items-center justify-between rounded-xl border border-white/10 bg-black/35 px-3 py-2">
                                    <div>
                                        <div className="font-f1-mono text-[9px] font-bold uppercase tracking-wider text-purple-200/70">
                                            Najłatwiejszy GP
                                        </div>
                                        <div className="text-xs font-bold text-white">{group.easiestRace.label}</div>
                                    </div>
                                    <span className="font-f1-mono text-xs font-extrabold text-emerald-300 tabular-nums">
                                        {group.easiestRace.avg}
                                    </span>
                                </div>
                            )}
                        </motion.div>
                    )}
                </SlideContainer>
            );
        },
    });

    /* 5. INTERACTIVE SPOTIFY-STYLE MINI-QUIZ */
    if (quiz) {
        slides.push({
            key: "quiz",
            label: "Quiz",
            theme: "quiz",
            watermark: "QUIZ",
            durationMs: null,
            transitionMode: "rise",
            render: ({ goNext }) => <QuizSlideContent quiz={quiz} onContinue={goNext} />,
        });
    }

    /* PERSONAL CHAPTER */
    if (me) {
        /* 6. MY POINTS — Grand Odometer & Radial Rank Ring */
        slides.push({
            key: "my-points",
            label: "Twój wynik",
            theme: "crimson",
            watermark: `P${me.rank}`,
            durationMs: 8000,
            transitionMode: "zoom",
            confetti: me.rank <= 3 ? "soft" : undefined,
            render: () => (
                <SlideContainer className="items-center text-center">
                    <motion.div
                        variants={riseItem}
                        className="text-sm font-semibold text-red-100/80"
                    >
                        {viewerName ? `${viewerName}, Twój bilans sezonu` : "Twój bilans sezonu"}
                    </motion.div>

                    <motion.div
                        variants={punchItem}
                        className="font-f1-display mt-1 text-[88px] font-black italic leading-[0.84] tracking-[-0.03em] text-white sm:text-[96px]"
                    >
                        <OdometerCounter to={me.points} duration={1900} />
                    </motion.div>

                    <motion.div
                        variants={riseItem}
                        className="font-f1-mono mt-2 text-xs font-extrabold uppercase tracking-[0.28em] text-[#FF4D4D]"
                    >
                        punktów łącznie
                    </motion.div>

                    {/* Radial Rank Gauge + Percentile Copy */}
                    <motion.div
                        variants={riseItem}
                        className="mt-6 flex w-full items-center gap-4 rounded-2xl border border-white/15 bg-black/40 p-4 text-left"
                    >
                        <RadialGauge
                            percent={Math.max(12, me.beatPercent)}
                            size={86}
                            stroke={7}
                            color={me.rank === 1 ? "#FFB800" : "#E60000"}
                            valueText={`P${me.rank}`}
                            label={`z ${me.totalMembers}`}
                        />
                        <div className="min-w-0 flex-1">
                            <div className="font-f1-display text-2xl font-black uppercase leading-tight text-white">
                                {me.rank === 1
                                    ? "Korona sezonu jest Twoja!"
                                    : me.rank <= 3
                                      ? "Miejsce na podium!"
                                      : `Lepiej niż ${me.beatPercent}% grupy`}
                            </div>
                            <p className="mt-1 text-xs text-red-100/70">
                                {me.totalMembers > 1
                                    ? `Wyprzedziłeś ${me.beatPercent}% uczestników w klasyfikacji generalnej.`
                                    : "Pierwszy pełny sezon w bazie."}
                            </p>
                        </div>
                    </motion.div>

                    {/* 3-Sector Telemetry Strip */}
                    <motion.div
                        variants={riseItem}
                        className="mt-4 grid w-full grid-cols-3 divide-x divide-white/10 rounded-2xl border border-white/10 bg-white/[0.04] py-3"
                    >
                        <div className="px-2">
                            <div className="font-f1-display text-3xl font-black leading-none text-white tabular-nums">
                                <OdometerCounter to={me.perfects} delay={450} duration={1100} />
                            </div>
                            <div className="font-f1-mono mt-1 text-[9px] font-bold uppercase tracking-wider text-white/60">
                                Idealne
                            </div>
                        </div>
                        <div className="px-2">
                            <div className="font-f1-display text-3xl font-black leading-none text-white tabular-nums">
                                <OdometerCounter to={me.avgPerRound} decimals={1} delay={600} duration={1100} />
                            </div>
                            <div className="font-f1-mono mt-1 text-[9px] font-bold uppercase tracking-wider text-white/60">
                                Śr. / runda
                            </div>
                        </div>
                        <div className="px-2">
                            <div className="font-f1-display text-3xl font-black leading-none text-white tabular-nums">
                                <OdometerCounter to={me.roundWins} delay={750} duration={1100} />
                            </div>
                            <div className="font-f1-mono mt-1 text-[9px] font-bold uppercase tracking-wider text-white/60">
                                Wygrane GP
                            </div>
                        </div>
                    </motion.div>
                </SlideContainer>
            ),
        });

        /* 7. MY JOURNEY — Interactive Season Telemetry Chart & Momentum */
        slides.push({
            key: "my-journey",
            label: "Przebieg",
            theme: "sprint",
            watermark: "SPRINT",
            durationMs: 9500,
            transitionMode: "sweep",
            render: () => {
                const improved = me.momentum.secondHalfAvg > me.momentum.firstHalfAvg;
                return (
                    <SlideContainer>
                        <motion.h2
                            variants={riseItem}
                            className="font-f1-display text-[40px] font-black uppercase leading-[0.92] tracking-[-0.02em] text-white"
                        >
                            {me.bestRank === me.worstRank ? (
                                <>Cały sezon na P{me.bestRank}. Absolutna stabilność.</>
                            ) : (
                                <>
                                    Od <span className="text-[#FF4D4D]">P{me.worstRank}</span> do{" "}
                                    <span className="text-emerald-400">P{me.bestRank}</span> — meta na P{me.rank}
                                </>
                            )}
                        </motion.h2>

                        <motion.div
                            variants={riseItem}
                            className="mt-4 rounded-2xl border border-white/12 bg-black/40 p-3.5"
                        >
                            <TelemetryRankChart history={me.history} totalMembers={me.totalMembers} />
                        </motion.div>

                        {/* Peak & Low Weekends */}
                        <div className="mt-3.5 grid grid-cols-2 gap-2.5">
                            {me.best && (
                                <motion.div
                                    variants={riseItem}
                                    className="rounded-xl border border-emerald-400/25 bg-emerald-500/10 p-3"
                                >
                                    <div className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-emerald-300">
                                        <Flame className="h-3.5 w-3.5" /> Szczyt formy
                                    </div>
                                    <div className="font-f1-display mt-1 text-2xl font-black leading-none text-white tabular-nums">
                                        {me.best.points} pkt
                                    </div>
                                    <div className="mt-0.5 truncate text-[11px] text-emerald-100/75">
                                        {me.best.label}
                                    </div>
                                </motion.div>
                            )}
                            {me.worst && (
                                <motion.div
                                    variants={riseItem}
                                    className="rounded-xl border border-white/12 bg-white/[0.05] p-3"
                                >
                                    <div className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-sky-300">
                                        <Snowflake className="h-3.5 w-3.5" /> Chłodniejszy GP
                                    </div>
                                    <div className="font-f1-display mt-1 text-2xl font-black leading-none text-white tabular-nums">
                                        {me.worst.points} pkt
                                    </div>
                                    <div className="mt-0.5 truncate text-[11px] text-white/65">
                                        {me.worst.label}
                                    </div>
                                </motion.div>
                            )}
                        </div>

                        {/* Evolution / Momentum Insight */}
                        <motion.div
                            variants={riseItem}
                            className="mt-3 flex items-center justify-between rounded-xl border border-white/10 bg-black/35 px-3.5 py-2.5 text-xs"
                        >
                            <span className="text-white/75">
                                {me.momentum.leaderRounds > 0
                                    ? `Na fotelu lidera przez ${me.momentum.leaderRounds} ${me.momentum.leaderRounds === 1 ? "rundę" : "rund"}`
                                    : improved
                                      ? "Druga połowa sezonu szybsza niż pierwsza"
                                      : "Mocniejsze otwarcie niż końcówka sezonu"}
                            </span>
                            <span className="font-f1-mono font-bold text-white tabular-nums">
                                {me.momentum.firstHalfAvg} → {me.momentum.secondHalfAvg}
                            </span>
                        </motion.div>
                    </SlideContainer>
                );
            },
        });

        /* 8. MY DRIVERS — Favourite P1 + Ally vs Nemesis Duel */
        slides.push({
            key: "my-drivers",
            label: "Kierowcy",
            theme: "emerald",
            watermark: "PADDOCK",
            durationMs: 8500,
            transitionMode: "sweep",
            render: () => {
                const fav = me.favouriteP1Pick;
                const favPct = fav && fav.total > 0 ? Math.round((fav.count / fav.total) * 100) : 0;
                const favColor = fav?.color || "#10B981";

                return (
                    <SlideContainer>
                        <motion.h2
                            variants={riseItem}
                            className="font-f1-display text-[44px] font-black uppercase leading-[0.9] tracking-[-0.02em] text-white"
                        >
                            Twoi <span className="text-emerald-400">kierowcy</span> sezonu
                        </motion.h2>

                        {fav && (
                            <motion.div
                                variants={punchItem}
                                className="mt-5 flex items-center gap-4 rounded-2xl border border-white/14 bg-black/45 p-4"
                            >
                                <RadialGauge
                                    percent={favPct}
                                    size={84}
                                    stroke={7}
                                    color={favColor}
                                    valueText={`${favPct}%`}
                                    label="na P1"
                                />
                                <div className="min-w-0 flex-1">
                                    <div className="font-f1-mono text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                                        Ulubiony typ na zwycięzcę
                                    </div>
                                    <div className="font-f1-display mt-0.5 truncate text-3xl font-black uppercase leading-none text-white">
                                        {fav.driver}
                                    </div>
                                    <div className="mt-1.5 text-xs text-emerald-100/75">
                                        {fav.count} z {fav.total} GP ·{" "}
                                        {fav.actualWins > 0
                                            ? `wygrał ${fav.actualWins}× z Twoim typem`
                                            : "ani razu nie dowiózł P1 z Twoim typem"}
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        <div className="mt-4 space-y-3">
                            {me.bestDriver && (
                                <motion.div
                                    variants={riseItem}
                                    className="flex items-center gap-3.5 rounded-2xl border border-emerald-400/30 bg-emerald-500/12 p-4"
                                >
                                    <div
                                        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-black/40 text-emerald-300"
                                    >
                                        <Handshake className="h-6 w-6" strokeWidth={2.2} />
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <div className="font-f1-mono text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-300">
                                            Najlepszy wspólnik
                                        </div>
                                        <div className="font-f1-display text-2xl font-black uppercase leading-tight text-white">
                                            {me.bestDriver.driver}
                                        </div>
                                        <div className="text-xs text-emerald-100/75">
                                            Dał Ci aż <span className="font-bold text-white">{me.bestDriver.points} pkt</span> w sezonie
                                        </div>
                                    </div>
                                    <span
                                        className="h-10 w-1.5 shrink-0 rounded-full"
                                        style={{ backgroundColor: me.bestDriver.color || "#10B981" }}
                                    />
                                </motion.div>
                            )}

                            {me.nemesisDriver && (
                                <motion.div
                                    variants={riseItem}
                                    className="flex items-center gap-3.5 rounded-2xl border border-rose-500/35 bg-rose-500/12 p-4"
                                >
                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-black/40 text-rose-300">
                                        <ShieldAlert className="h-6 w-6" strokeWidth={2.2} />
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <div className="font-f1-mono text-[10px] font-bold uppercase tracking-[0.2em] text-rose-300">
                                            Twój nemezis
                                        </div>
                                        <div className="font-f1-display text-2xl font-black uppercase leading-tight text-white">
                                            {me.nemesisDriver.driver}
                                        </div>
                                        <div className="text-xs text-rose-100/75">
                                            Mylił Cię średnio o{" "}
                                            <span className="font-bold text-white">{me.nemesisDriver.avgError} poz.</span>
                                        </div>
                                    </div>
                                    <span
                                        className="h-10 w-1.5 shrink-0 rounded-full"
                                        style={{ backgroundColor: me.nemesisDriver.color || "#F43F5E" }}
                                    />
                                </motion.div>
                            )}
                        </div>
                    </SlideContainer>
                );
            },
        });

        /* 9. PRE-SEASON PREDICTIONS VS REALITY — Timing Flip Board */
        if (me.seasonPrediction) {
            const sp = me.seasonPrediction;
            slides.push({
                key: "my-season-pred",
                label: "Typy z marca",
                theme: "crystal",
                watermark: "PROGNOZA",
                durationMs: 9000,
                transitionMode: "rise",
                render: () => (
                    <SlideContainer>
                        <motion.h2
                            variants={riseItem}
                            className="font-f1-display text-[40px] font-black uppercase leading-[0.92] tracking-[-0.02em] text-white"
                        >
                            {sp.championCorrect ? (
                                <>
                                    Trafione w marcu! <span className="text-amber-400">{sp.predictedChampion}</span> mistrzem
                                </>
                            ) : (
                                <>
                                    Twój typ z marca: <span className="text-amber-400">{sp.predictedChampion}</span>
                                </>
                            )}
                        </motion.h2>

                        <motion.p variants={riseItem} className="mt-2 text-xs font-medium text-amber-100/75">
                            {sp.exact} idealnych pozycji · {sp.close} w granicach ±2 ·{" "}
                            <span className="font-bold text-white">P{sp.rankInGroup}</span> w grupie za trafność
                        </motion.p>

                        {/* Flip-Board Timing Tower */}
                        <div className="mt-5 space-y-1.5">
                            <div className="font-f1-mono flex items-center justify-between px-3 text-[9px] font-bold uppercase tracking-[0.2em] text-white/45">
                                <span>Typ z marca</span>
                                <span>Meta {data.year}</span>
                            </div>
                            {sp.top.map(t => {
                                const diff = t.actualPos == null ? null : t.actualPos - t.pos;
                                const exact = diff === 0;
                                const close = diff != null && Math.abs(diff) <= 2 && !exact;
                                return (
                                    <motion.div
                                        key={t.pos}
                                        variants={riseItem}
                                        className={clsx(
                                            "flex items-center gap-3 rounded-xl border px-3 py-2.5",
                                            exact
                                                ? "border-emerald-400/45 bg-emerald-500/15"
                                                : "border-white/10 bg-black/40",
                                        )}
                                    >
                                        <span className="font-f1-mono w-7 text-xs font-extrabold text-amber-300/80">
                                            P{t.pos}
                                        </span>
                                        <span
                                            className="h-4 w-1 rounded-full"
                                            style={{ backgroundColor: t.color || "#F59E0B" }}
                                        />
                                        <span className="flex-1 truncate text-sm font-bold text-white">
                                            {t.driver}
                                        </span>
                                        <span
                                            className={clsx(
                                                "font-f1-mono rounded-md px-2 py-0.5 text-[11px] font-extrabold tabular-nums",
                                                exact
                                                    ? "bg-emerald-400 text-black"
                                                    : close
                                                      ? "bg-amber-400/20 text-amber-200"
                                                      : "bg-white/10 text-white/70",
                                            )}
                                        >
                                            {t.actualPos == null ? "—" : exact ? `P${t.actualPos} ✓` : `P${t.actualPos}`}
                                        </span>
                                    </motion.div>
                                );
                            })}
                        </div>

                        {me.seasonExtras.length > 0 && (
                            <div className="mt-4 space-y-1.5 border-t border-white/10 pt-3">
                                {me.seasonExtras.map(e => (
                                    <motion.div
                                        key={e.label}
                                        variants={riseItem}
                                        className="flex items-center justify-between gap-2 text-xs"
                                    >
                                        <span className="truncate text-white/65">{e.label}</span>
                                        <span
                                            className={clsx(
                                                "inline-flex shrink-0 items-center gap-1 font-bold",
                                                e.correct ? "text-emerald-300" : "text-white/50",
                                            )}
                                        >
                                            {e.correct ? <Check className="h-3.5 w-3.5" /> : <X className="h-3.5 w-3.5" />}
                                            {e.predicted}
                                        </span>
                                    </motion.div>
                                ))}
                            </div>
                        )}
                    </SlideContainer>
                ),
            });
        }

        /* 10. PLAYER ARCHETYPE — 3D Holographic FIA Paddock Pass */
        slides.push({
            key: "persona",
            label: "Styl jazdy",
            theme: "persona",
            watermark: "DNA",
            durationMs: 9500,
            transitionMode: "zoom",
            render: () => (
                <SlideContainer>
                    <motion.div variants={riseItem} className="mb-3.5">
                        <h2 className="font-f1-display text-[36px] font-black uppercase leading-none text-white">
                            Twój styl typowania
                        </h2>
                    </motion.div>
                    <PersonaPassCard me={me} viewerName={viewerName} year={data.year} />
                </SlideContainer>
            ),
        });

        /* 11. PERSONAL AWARDS — Collectible Foil Trading Card Deck */
        if (myAwards.length > 0) {
            slides.push({
                key: "my-awards",
                label: "Wyróżnienia",
                theme: "vault",
                watermark: "TROFEA",
                durationMs: myAwards.length > 1 ? null : 8500,
                transitionMode: "zoom",
                confetti: "soft",
                render: () => (
                    <SlideContainer>
                        <motion.h2
                            variants={riseItem}
                            className="font-f1-display mb-5 text-[42px] font-black uppercase leading-[0.9] tracking-[-0.02em] text-white"
                        >
                            {myAwards.length > 1 ? (
                                <>
                                    Twoje <span className="text-amber-300">{myAwards.length} statuetki</span> sezonu
                                </>
                            ) : (
                                <>
                                    Twoje <span className="text-amber-300">wyróżnienie</span> sezonu
                                </>
                            )}
                        </motion.h2>
                        <AwardsDeckShowcase
                            awards={myAwards}
                            members={members}
                            viewerId={data.viewerId}
                        />
                    </SlideContainer>
                ),
            });
        }
    }

    /* 12. GROUP GALA — Broadcast Scrollable Awards Board */
    slides.push({
        key: "gala",
        label: "Gala nagród",
        theme: "gala",
        watermark: "GALA",
        durationMs: null,
        transitionMode: "rise",
        render: () => (
            <SlideContainer className="justify-start pb-14 pt-16">
                <motion.h2
                    variants={riseItem}
                    className="font-f1-display mb-1 text-[40px] font-black uppercase leading-[0.9] tracking-[-0.02em] text-white"
                >
                    Gala nagród <span className="text-purple-400">{data.year}</span>
                </motion.h2>
                <motion.p variants={riseItem} className="mb-4 text-xs text-purple-100/70">
                    Każdy gracz zapisał się w historii sezonu ({awards.length} kategorii)
                </motion.p>
                <div
                    className="summary-scroll -mx-1 flex-1 space-y-2.5 overflow-y-auto overscroll-contain px-1 pb-6"
                    data-scroll
                >
                    {awards.map(a => (
                        <GalaAwardRow
                            key={a.id}
                            award={a}
                            members={members}
                            highlight={data.viewerId}
                        />
                    ))}
                </div>
            </SlideContainer>
        ),
    });

    /* 13. FINAL STANDINGS — Staggered 3 -> 2 -> 1 Animated Rising F1 Podium */
    slides.push({
        key: "standings",
        label: "Podium",
        theme: "podium",
        watermark: "PODIUM",
        durationMs: null,
        transitionMode: "zoom",
        confetti: "intense",
        render: () => {
            const podium = standings.slice(0, 3);
            const displayOrder = [podium[1], podium[0], podium[2]].filter(Boolean);
            const pedestalHeight: Record<number, number> = { 1: 112, 2: 78, 3: 56 };
            const revealDelay: Record<number, number> = { 3: 0.25, 2: 0.65, 1: 1.05 };

            return (
                <SlideContainer className="justify-start pb-14 pt-16">
                    <motion.h2
                        variants={riseItem}
                        className="font-f1-display text-center text-[42px] font-black uppercase leading-[0.9] tracking-[-0.02em] text-white"
                    >
                        Klasyfikacja <span className="text-amber-400">końcowa</span>
                    </motion.h2>

                    {/* Rising 3 -> 2 -> 1 F1 Podium */}
                    <div className="mb-4 mt-5 flex items-end justify-center gap-3">
                        {displayOrder.map(s => {
                            const rank = Math.min(s.rank, 3);
                            const delay = revealDelay[rank] ?? 0.4;
                            const isFirst = rank === 1;
                            return (
                                <motion.div
                                    key={s.userId}
                                    initial={{ opacity: 0, y: 40 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay, duration: 0.6, ease: EASE_EXPO }}
                                    className="flex w-[104px] flex-col items-center"
                                >
                                    {isFirst && (
                                        <motion.div
                                            initial={{ scale: 0, y: 10 }}
                                            animate={{ scale: 1, y: 0 }}
                                            transition={{ delay: delay + 0.25, ...SPRING_SNAP }}
                                            className="mb-1 text-amber-400"
                                        >
                                            <Crown className="h-5 w-5" strokeWidth={2.4} />
                                        </motion.div>
                                    )}
                                    <DriverAvatar
                                        src={s.avatar}
                                        name={s.name}
                                        size={isFirst ? 60 : 48}
                                        ring={
                                            isFirst
                                                ? "ring-4 ring-amber-400 shadow-[0_0_24px_rgba(255,184,0,0.45)]"
                                                : rank === 2
                                                  ? "ring-2 ring-zinc-300"
                                                  : "ring-2 ring-orange-500/80"
                                        }
                                    />
                                    <div className="mt-1.5 w-full truncate text-center text-xs font-black text-white">
                                        {s.name}
                                    </div>
                                    <div className="font-f1-mono text-[11px] font-bold text-amber-200/80 tabular-nums">
                                        {s.points} pkt
                                    </div>
                                    <motion.div
                                        initial={{ scaleY: 0 }}
                                        animate={{ scaleY: 1 }}
                                        style={{ height: pedestalHeight[rank], transformOrigin: "bottom" }}
                                        transition={{ delay: delay + 0.1, duration: 0.62, ease: EASE_EXPO }}
                                        className={clsx(
                                            "font-f1-display mt-1.5 flex w-full items-start justify-center overflow-hidden rounded-t-xl pt-2 text-3xl font-black italic",
                                            isFirst
                                                ? "bg-gradient-to-b from-amber-300 via-amber-400 to-amber-600 text-black"
                                                : rank === 2
                                                  ? "bg-gradient-to-b from-zinc-200 to-zinc-500 text-black"
                                                  : "bg-gradient-to-b from-orange-500 to-orange-900 text-white",
                                        )}
                                    >
                                        {s.rank}
                                    </motion.div>
                                </motion.div>
                            );
                        })}
                    </div>

                    {/* Rest of Standings */}
                    <div
                        className="summary-scroll -mx-1 flex-1 space-y-1.5 overflow-y-auto overscroll-contain px-1 pb-6"
                        data-scroll
                    >
                        {standings.slice(3).map(s => (
                            <motion.div
                                key={s.userId}
                                variants={riseItem}
                                className={clsx(
                                    "flex items-center gap-3 rounded-xl border px-3 py-2",
                                    s.userId === data.viewerId
                                        ? "border-[#E60000]/70 bg-[#E60000]/18"
                                        : "border-white/10 bg-black/40",
                                )}
                            >
                                <span className="font-f1-mono w-6 text-xs font-extrabold text-white/55">
                                    P{s.rank}
                                </span>
                                <DriverAvatar src={s.avatar} name={s.name} size={28} />
                                <span className="flex-1 truncate text-sm font-bold text-white">{s.name}</span>
                                <span className="font-f1-mono text-sm font-extrabold text-white/90 tabular-nums">
                                    {s.points}
                                </span>
                            </motion.div>
                        ))}
                    </div>
                </SlideContainer>
            );
        },
    });

    /* 14. GRAND FINALE — Shareable 9:16 Season Card with 4 Themes & PNG Export */
    slides.push({
        key: "finale",
        label: "Karta sezonu",
        theme: "finale",
        watermark: String(data.year),
        durationMs: null,
        transitionMode: "zoom",
        render: ({ replay }) => (
            <ShareCardFinale
                data={data}
                viewerName={viewerName}
                myAwards={myAwards}
                onReplay={replay}
            />
        ),
    });

    return slides;
}

/* ───────────────────────── Slide Transition Variants ───────────────────────── */
function getSlideMotionProps(mode: TransitionMode, dir: number, reduced: boolean) {
    if (reduced) {
        return {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            exit: { opacity: 0 },
            transition: { duration: 0.2 },
        };
    }
    if (mode === "zoom") {
        return {
            initial: { opacity: 0, scale: dir > 0 ? 0.93 : 1.06 },
            animate: { opacity: 1, scale: 1 },
            exit: { opacity: 0, scale: dir > 0 ? 1.05 : 0.94 },
            transition: { duration: 0.44, ease: EASE_EXPO },
        };
    }
    if (mode === "rise") {
        return {
            initial: { opacity: 0, y: dir > 0 ? 44 : -44 },
            animate: { opacity: 1, y: 0 },
            exit: { opacity: 0, y: dir > 0 ? -32 : 32 },
            transition: { duration: 0.42, ease: EASE_EXPO },
        };
    }
    return {
        initial: { opacity: 0, x: dir * 56 },
        animate: { opacity: 1, x: 0 },
        exit: { opacity: 0, x: dir * -56 },
        transition: { duration: 0.4, ease: EASE_EXPO },
    };
}

/* ───────────────────────── Main Story Player ───────────────────────── */
export default function SeasonWrappedContent({
    initialData,
}: {
    initialData?: SeasonWrappedData;
} = {}) {
    const router = useRouter();
    const reduced = useReducedMotion();

    const [result, setResult] = useState<SeasonWrappedResult | null>(
        initialData ? { status: "ok", data: initialData, viewerIsAdmin: false } : null,
    );
    const [error, setError] = useState(false);
    const [index, setIndex] = useState(0);
    const [dir, setDir] = useState(1);

    // Spotify-style auto-advance & hold-to-pause state
    const [userPaused, setUserPaused] = useState(false);
    const [holdPaused, setHoldPaused] = useState(false);
    const [progress, setProgress] = useState(0); // 0..1 for current slide
    const progressRef = useRef(0);
    const lastIndexRef = useRef(0);

    const touchRef = useRef({ x: 0, y: 0, moved: false });
    const holdTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const holdTriggeredRef = useRef(false);

    useEffect(() => {
        if (initialData) return;
        getSeasonWrappedData()
            .then(setResult)
            .catch(() => setError(true));
    }, [initialData]);

    const data = result?.status === "ok" ? result.data : null;
    const viewerName = data?.me
        ? data.standings.find(s => s.userId === data.viewerId)?.name ?? null
        : null;
    const exitPath = result?.status === "ok" && result.viewerIsAdmin ? "/admin" : "/leaderboard";

    const slides = useMemo(() => (data ? buildSlides(data, viewerName) : []), [data, viewerName]);
    const total = slides.length;

    const go = useCallback(
        (delta: number) => {
            setIndex(i => {
                const max = Math.max(0, total - 1);
                const next = Math.min(Math.max(i + delta, 0), max);
                if (next !== i) {
                    setDir(delta >= 0 ? 1 : -1);
                    setProgress(0);
                }
                return next;
            });
        },
        [total],
    );

    const jumpTo = useCallback(
        (target: number) => {
            setIndex(i => {
                const max = Math.max(0, total - 1);
                const next = Math.min(Math.max(target, 0), max);
                if (next !== i) {
                    setDir(next > i ? 1 : -1);
                    setProgress(0);
                }
                return next;
            });
        },
        [total],
    );

    const replay = useCallback(() => {
        setDir(-1);
        setIndex(0);
        setProgress(0);
        setUserPaused(false);
    }, []);

    const current = slides[index];
    const isLast = index === total - 1;
    const isPaused = userPaused || holdPaused || Boolean(reduced) || !current?.durationMs;

    // Auto-advance rAF timer (StrictMode-safe, tab-switch-safe, exact pause/resume)
    useEffect(() => {
        if (lastIndexRef.current !== index) {
            lastIndexRef.current = index;
            progressRef.current = 0;
        }
        const duration = current?.durationMs;
        if (!duration || isPaused || isLast) return;

        let raf = 0;
        let lastTime = performance.now();
        let elapsed = progressRef.current * duration;

        const tick = (now: number) => {
            const dt = Math.min(now - lastTime, 100);
            lastTime = now;
            elapsed += dt;
            const next = Math.min(elapsed / duration, 1);
            progressRef.current = next;
            setProgress(next);
            if (next >= 1) {
                go(1);
                return;
            }
            raf = requestAnimationFrame(tick);
        };

        raf = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf);
    }, [index, current, isPaused, isLast, go]);

    // Keyboard navigation
    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "ArrowRight") {
                e.preventDefault();
                go(1);
            } else if (e.key === "ArrowLeft") {
                e.preventDefault();
                go(-1);
            } else if (e.key === " " || e.key.toLowerCase() === "p") {
                e.preventDefault();
                setUserPaused(p => !p);
            } else if (e.key === "Escape") {
                router.push(exitPath);
            }
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [go, router, exitPath]);

    // Hold-to-pause helpers
    const startHold = (target: EventTarget | null) => {
        const el = target as HTMLElement | null;
        if (el?.closest("button, a, [data-scroll], [data-interactive]")) return;
        holdTriggeredRef.current = false;
        holdTimerRef.current = setTimeout(() => {
            holdTriggeredRef.current = true;
            setHoldPaused(true);
        }, 170);
    };

    const endHold = () => {
        if (holdTimerRef.current) {
            clearTimeout(holdTimerRef.current);
            holdTimerRef.current = null;
        }
        if (holdTriggeredRef.current) {
            setHoldPaused(false);
        }
    };

    /* ── Error / Not Finished State ── */
    if (error || (result && result.status !== "ok")) {
        const notFinished = result?.status === "not_finished";
        return (
            <div className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[#09090C] p-8 text-center text-white">
                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#E60000]/35 bg-[#E60000]/15 text-[#FF4D4D]">
                    <Flag className="h-8 w-8" />
                </div>
                <h1 className="font-f1-display text-4xl font-black uppercase tracking-tight">
                    {notFinished ? "Sezon jeszcze trwa" : "Nie udało się wczytać podsumowania"}
                </h1>
                <p className="mt-2 max-w-xs text-sm text-zinc-400">
                    {notFinished
                        ? "Podsumowanie sezonu odblokuje się, gdy administrator zamknie ostatni wyścig i zakończy sezon."
                        : "Sprawdź połączenie i spróbuj ponownie za chwilę."}
                </p>
                <button
                    type="button"
                    onClick={() => router.push("/calendar")}
                    className="mt-7 rounded-xl bg-[#E60000] px-7 py-3 text-xs font-black uppercase tracking-wider text-white transition hover:bg-[#ff1919]"
                >
                    Wróć do kalendarza
                </button>
            </div>
        );
    }

    /* ── Loading State (F1 Telemetry Boot) ── */
    if (!data || !current) {
        return (
            <div className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[#09090C] text-white">
                <div className="flex items-center gap-2">
                    {[0, 1, 2, 3, 4].map(i => (
                        <motion.span
                            key={i}
                            className="h-3.5 w-3.5 rounded-full bg-[#E60000]"
                            animate={{ opacity: [0.2, 1, 0.2], scale: [0.85, 1.15, 0.85] }}
                            transition={{ duration: 1.1, delay: i * 0.14, repeat: Infinity }}
                        />
                    ))}
                </div>
                <p className="font-f1-mono mt-6 text-[11px] font-bold uppercase tracking-[0.28em] text-zinc-400">
                    Ładowanie telemetrii sezonu…
                </p>
            </div>
        );
    }

    /* ── Touch / Click Navigation ── */
    const onTouchStart = (e: React.TouchEvent) => {
        touchRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY, moved: false };
        startHold(e.target);
    };
    const onTouchEnd = (e: React.TouchEvent) => {
        endHold();
        const dx = e.changedTouches[0].clientX - touchRef.current.x;
        const dy = e.changedTouches[0].clientY - touchRef.current.y;
        if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
            touchRef.current.moved = true;
            go(dx < 0 ? 1 : -1);
        } else if (Math.abs(dy) > 12) {
            touchRef.current.moved = true;
        }
    };
    const onStageClick = (e: React.MouseEvent<HTMLDivElement>) => {
        if (holdTriggeredRef.current) {
            holdTriggeredRef.current = false;
            return;
        }
        if (touchRef.current.moved) {
            touchRef.current.moved = false;
            return;
        }
        if ((e.target as HTMLElement).closest("button, a, [data-scroll], [data-interactive]")) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const relX = (e.clientX - rect.left) / rect.width;
        go(relX < 0.28 ? -1 : 1);
    };

    const motionProps = getSlideMotionProps(current.transitionMode ?? "sweep", dir, Boolean(reduced));

    return (
        <div
            className="fixed inset-0 z-[200] flex select-none items-center justify-center overflow-hidden bg-[#050507] text-white"
            style={{ height: "100dvh" }}
        >
            {/* Desktop Left Navigation Arrow */}
            <button
                type="button"
                onClick={() => go(-1)}
                disabled={index === 0}
                aria-label="Poprzedni slajd"
                className="mr-5 hidden h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white backdrop-blur-md transition hover:bg-white/15 disabled:pointer-events-none disabled:opacity-0 md:flex"
            >
                <ChevronLeft className="h-6 w-6" />
            </button>

            {/* Story Frame — Full-Bleed on Mobile, Cinematic 9:16 Theater on Desktop */}
            <div
                className="relative h-full w-full overflow-hidden bg-[#0A0A0D] md:h-[min(860px,93dvh)] md:w-[436px] md:rounded-[28px] md:border md:border-white/14 md:shadow-[0_30px_90px_rgba(0,0,0,0.85)]"
                onTouchStart={onTouchStart}
                onTouchEnd={onTouchEnd}
                onMouseDown={e => startHold(e.target)}
                onMouseUp={endHold}
                onMouseLeave={endHold}
                onClick={onStageClick}
            >
                {/* Segmented Interactive Story Progress Bar */}
                <div className="absolute inset-x-0 top-0 z-50 flex gap-1 px-3 pt-[max(env(safe-area-inset-top),10px)]">
                    {slides.map((s, i) => {
                        const fillPct =
                            i < index
                                ? 100
                                : i === index
                                  ? current.durationMs
                                      ? Math.min(100, progress * 100)
                                      : 100
                                  : 0;
                        return (
                            <button
                                key={s.key}
                                type="button"
                                aria-label={`Slajd ${i + 1}: ${s.label}`}
                                onClick={e => {
                                    e.stopPropagation();
                                    jumpTo(i);
                                }}
                                className="group flex h-4 flex-1 items-center py-1"
                            >
                                <span className="block h-[3px] w-full overflow-hidden rounded-full bg-white/20">
                                    <span
                                        className="block h-full rounded-full bg-white transition-[width] duration-75 ease-linear"
                                        style={{ width: `${fillPct}%` }}
                                    />
                                </span>
                            </button>
                        );
                    })}
                </div>

                {/* Top Story Controls Bar */}
                <div
                    className="pointer-events-none absolute inset-x-3 z-50 flex items-center justify-between"
                    style={{ top: "calc(max(env(safe-area-inset-top), 10px) + 18px)" }}
                >
                    {/* Left Chapter Pill / Pause Badge */}
                    <div className="flex items-center gap-2">
                        <span className="font-f1-mono rounded-full border border-white/12 bg-black/45 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white/85 backdrop-blur-md">
                            {current.label} · {index + 1}/{total}
                        </span>
                        {holdPaused && (
                            <span className="font-f1-mono rounded-full bg-white px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-black">
                                Pauza
                            </span>
                        )}
                    </div>

                    {/* Right Play/Pause & Exit Controls */}
                    <div className="pointer-events-auto flex items-center gap-1.5">
                        {current.durationMs && !isLast && (
                            <button
                                type="button"
                                onClick={e => {
                                    e.stopPropagation();
                                    setUserPaused(p => !p);
                                }}
                                aria-label={userPaused ? "Wznów odtwarzanie" : "Wstrzymaj odtwarzanie"}
                                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-black/45 text-white backdrop-blur-md transition hover:bg-white/20"
                            >
                                {userPaused ? <Play className="h-3.5 w-3.5 fill-current" /> : <Pause className="h-3.5 w-3.5" />}
                            </button>
                        )}
                        <button
                            type="button"
                            onClick={e => {
                                e.stopPropagation();
                                router.push(exitPath);
                            }}
                            aria-label="Zamknij podsumowanie"
                            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-black/45 text-white backdrop-blur-md transition hover:bg-white/20"
                        >
                            <X className="h-4 w-4" />
                        </button>
                    </div>
                </div>

                {/* Animated Slide Viewport */}
                <AnimatePresence mode="popLayout" initial={false} custom={dir}>
                    <motion.div
                        key={current.key}
                        className="absolute inset-0"
                        initial={motionProps.initial}
                        animate={motionProps.animate}
                        exit={motionProps.exit}
                        transition={motionProps.transition}
                    >
                        <SlideStageBackdrop
                            theme={current.theme}
                            watermark={current.watermark}
                            paused={userPaused || holdPaused}
                        />
                        {current.confetti && <ConfettiBurst intense={current.confetti === "intense"} />}
                        {current.render({ goNext: () => go(1), replay })}
                    </motion.div>
                </AnimatePresence>

                {/* Bottom Compact Controls (Mobile + Accessibility) */}
                <div className="pointer-events-none absolute inset-x-4 bottom-4 z-50 flex items-center justify-between">
                    <button
                        type="button"
                        onClick={e => {
                            e.stopPropagation();
                            go(-1);
                        }}
                        disabled={index === 0}
                        aria-label="Poprzedni slajd"
                        className="pointer-events-auto flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-black/45 text-white backdrop-blur-md transition hover:bg-white/20 disabled:pointer-events-none disabled:opacity-0"
                    >
                        <ChevronLeft className="h-4 w-4" />
                    </button>

                    <span className="font-f1-mono text-[10px] font-bold uppercase tracking-[0.18em] text-white/45">
                        {isLast ? "F1 TYPY · 2026" : "Przytrzymaj, aby wstrzymać"}
                    </span>

                    {isLast ? (
                        <button
                            type="button"
                            onClick={e => {
                                e.stopPropagation();
                                replay();
                            }}
                            aria-label="Obejrzyj od początku"
                            className="pointer-events-auto flex h-9 items-center gap-1.5 rounded-full bg-[#E60000] px-3.5 text-[11px] font-black uppercase tracking-wider text-white transition hover:bg-[#ff1919]"
                        >
                            <RotateCcw className="h-3.5 w-3.5" /> Start
                        </button>
                    ) : (
                        <button
                            type="button"
                            onClick={e => {
                                e.stopPropagation();
                                go(1);
                            }}
                            aria-label="Następny slajd"
                            className="pointer-events-auto flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-black/45 text-white backdrop-blur-md transition hover:bg-white/20"
                        >
                            <ChevronRight className="h-4 w-4" />
                        </button>
                    )}
                </div>
            </div>

            {/* Desktop Right Navigation Arrow */}
            <button
                type="button"
                onClick={() => (isLast ? replay() : go(1))}
                aria-label={isLast ? "Obejrzyj od nowa" : "Następny slajd"}
                className="ml-5 hidden h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white backdrop-blur-md transition hover:bg-white/15 md:flex"
            >
                {isLast ? <RotateCcw className="h-5 w-5" /> : <ChevronRight className="h-6 w-6" />}
            </button>
        </div>
    );
}
