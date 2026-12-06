"use client";
/* eslint-disable @next/next/no-img-element */

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { X, ChevronRight, ChevronLeft, Trophy, Flag, RotateCcw } from "lucide-react";
import { clsx } from "clsx";
import { getSeasonWrappedData, type SeasonWrappedResult } from "@/app/actions/seasonWrapped";
import type { SeasonWrappedData, SWAward } from "@/lib/seasonWrapped";

/* ───────────────────────── Motion presets ───────────────────────── */
const SPRING = { type: "spring", stiffness: 220, damping: 26 } as const;
const BOUNCY = { type: "spring", stiffness: 400, damping: 22 } as const;

const stagger: Variants = { hidden: {}, visible: { transition: { staggerChildren: 0.11, delayChildren: 0.15 } } };
const item: Variants = {
    hidden: { opacity: 0, y: 28, filter: "blur(8px)" },
    visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: SPRING },
};
const pop: Variants = {
    hidden: { opacity: 0, scale: 0.4, rotate: -12 },
    visible: { opacity: 1, scale: 1, rotate: 0, transition: BOUNCY },
};
const hero: Variants = {
    hidden: { opacity: 0, y: 60, scale: 0.85, filter: "blur(16px)" },
    visible: { opacity: 1, y: 0, scale: 1, filter: "blur(0px)", transition: { type: "spring", stiffness: 110, damping: 18 } },
};

const TONES: Record<SWAward["tone"], { text: string; bg: string; border: string; glow: string }> = {
    gold: { text: "text-amber-300", bg: "bg-amber-400/10", border: "border-amber-400/30", glow: "#F59E0B" },
    red: { text: "text-red-400", bg: "bg-red-500/10", border: "border-red-500/30", glow: "#E60000" },
    purple: { text: "text-purple-300", bg: "bg-purple-500/10", border: "border-purple-500/30", glow: "#8B5CF6" },
    blue: { text: "text-sky-300", bg: "bg-sky-500/10", border: "border-sky-500/30", glow: "#0EA5E9" },
    green: { text: "text-emerald-300", bg: "bg-emerald-500/10", border: "border-emerald-500/30", glow: "#10B981" },
    amber: { text: "text-orange-300", bg: "bg-orange-500/10", border: "border-orange-500/30", glow: "#F97316" },
    pink: { text: "text-pink-300", bg: "bg-pink-500/10", border: "border-pink-500/30", glow: "#EC4899" },
    cyan: { text: "text-cyan-300", bg: "bg-cyan-500/10", border: "border-cyan-500/30", glow: "#06B6D4" },
    gray: { text: "text-gray-300", bg: "bg-white/5", border: "border-white/15", glow: "#9CA3AF" },
};

/* ───────────────────────── Small building blocks ───────────────────────── */
function Counter({ to, duration = 1600, delay = 0, decimals = 0 }: { to: number; duration?: number; delay?: number; decimals?: number }) {
    const [v, setV] = useState(0);
    useEffect(() => {
        let raf = 0;
        const t = setTimeout(() => {
            const t0 = performance.now();
            const tick = (now: number) => {
                const p = Math.min((now - t0) / duration, 1);
                setV(to * (1 - Math.pow(1 - p, 4)));
                if (p < 1) raf = requestAnimationFrame(tick);
            };
            raf = requestAnimationFrame(tick);
        }, delay);
        return () => {
            clearTimeout(t);
            cancelAnimationFrame(raf);
        };
    }, [to, duration, delay]);
    return <>{decimals ? v.toFixed(decimals) : Math.round(v).toLocaleString("pl-PL")}</>;
}

function Backdrop({ from, to, accent }: { from: string; to: string; accent: string }) {
    const blobs = useMemo(
        () =>
            Array.from({ length: 3 }, (_, i) => ({
                k: i,
                size: 260 + i * 90,
                x: [10, 60, 30][i],
                y: [15, 55, 80][i],
                dur: 9 + i * 3,
            })),
        [],
    );
    return (
        <div className="pointer-events-none absolute inset-0 overflow-hidden" style={{ background: `linear-gradient(160deg, ${from} 0%, #0D0D0D 55%, ${to} 100%)` }}>
            {blobs.map(b => (
                <motion.div
                    key={b.k}
                    className="absolute rounded-full blur-3xl"
                    style={{ width: b.size, height: b.size, left: `${b.x}%`, top: `${b.y}%`, background: accent, opacity: 0.16, translateX: "-50%", translateY: "-50%" }}
                    animate={{ x: [0, 40, -30, 0], y: [0, -30, 20, 0], scale: [1, 1.15, 0.95, 1] }}
                    transition={{ duration: b.dur, repeat: Infinity, ease: "easeInOut" }}
                />
            ))}
            {/* subtle checkered stripe */}
            <div
                className="absolute -right-10 top-0 h-full w-24 rotate-12 opacity-[0.04]"
                style={{ backgroundImage: "repeating-conic-gradient(#fff 0% 25%, transparent 0% 50%)", backgroundSize: "24px 24px" }}
            />
        </div>
    );
}

/** Deterministic pseudo-random in [0,1) — keeps render pure */
const prand = (i: number, k: number) => {
    const s = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
    return s - Math.floor(s);
};

function Confetti() {
    const pieces = useMemo(
        () =>
            Array.from({ length: 60 }, (_, i) => ({
                id: i,
                x: (prand(i, 1) - 0.5) * 700,
                y: -(prand(i, 2) * 500 + 200),
                r: prand(i, 3) * 720 - 360,
                c: ["#E60000", "#FFD700", "#10B981", "#8B5CF6", "#F59E0B", "#fff", "#0EA5E9"][i % 7],
                d: prand(i, 4) * 0.4,
                w: prand(i, 5) * 8 + 4,
                h: prand(i, 6) * 6 + 3,
            })),
        [],
    );
    return (
        <div className="pointer-events-none absolute inset-0 z-40 overflow-hidden">
            {pieces.map(p => (
                <motion.div
                    key={p.id}
                    className="absolute left-1/2 top-1/2 rounded-sm"
                    style={{ width: p.w, height: p.h, backgroundColor: p.c }}
                    initial={{ x: 0, y: 0, opacity: 0, scale: 0 }}
                    animate={{ x: p.x, y: [0, p.y, p.y + 600], rotate: p.r, opacity: [0, 1, 1, 0], scale: [0, 1, 1, 0.6] }}
                    transition={{ duration: 2.6, delay: p.d, ease: [0.2, 0.8, 0.4, 1] }}
                />
            ))}
        </div>
    );
}

function Avatar({ src, name, size = 40, ring }: { src: string; name: string; size?: number; ring?: string }) {
    return (
        <img
            src={src}
            alt={name}
            width={size}
            height={size}
            className={clsx("shrink-0 rounded-full object-cover", ring)}
            style={{ width: size, height: size }}
        />
    );
}

function Kicker({ children, color = "text-[#E60000]" }: { children: React.ReactNode; color?: string }) {
    return (
        <motion.div variants={item} className={clsx("mb-3 text-[10px] font-black uppercase tracking-[0.4em]", color)}>
            {children}
        </motion.div>
    );
}

function Slide({ children, className }: { children: React.ReactNode; className?: string }) {
    return (
        <motion.div
            className={clsx("relative z-10 mx-auto flex h-full w-full max-w-md flex-col justify-center px-6 pb-14 pt-16", className)}
            variants={stagger}
            initial="hidden"
            animate="visible"
        >
            {children}
        </motion.div>
    );
}

function StatTile({ label, value, sub, delay = 0 }: { label: string; value: React.ReactNode; sub?: string; delay?: number }) {
    return (
        <motion.div variants={item} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-md" transition={{ delay }}>
            <div className="text-[9px] font-black uppercase tracking-[0.25em] text-gray-500">{label}</div>
            <div className="mt-1 text-3xl font-black tabular-nums text-white">{value}</div>
            {sub && <div className="mt-0.5 text-[11px] font-medium text-gray-500">{sub}</div>}
        </motion.div>
    );
}

function AwardCard({ award, members, highlight, big }: { award: SWAward; members: Map<string, { name: string; avatar: string }>; highlight?: string | null; big?: boolean }) {
    const tone = TONES[award.tone];
    const mine = highlight ? award.winners.includes(highlight) : false;
    return (
        <motion.div
            variants={item}
            className={clsx(
                "relative overflow-hidden rounded-2xl border p-4",
                tone.bg,
                mine ? "border-white/60 ring-2 ring-white/30" : tone.border,
            )}
        >
            <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full blur-2xl" style={{ background: tone.glow, opacity: 0.25 }} />
            <div className="relative flex items-start gap-3">
                <div className={clsx("flex shrink-0 items-center justify-center rounded-xl bg-black/30", big ? "h-14 w-14 text-3xl" : "h-11 w-11 text-2xl")}>{award.emoji}</div>
                <div className="min-w-0 flex-1">
                    <div className={clsx("font-black uppercase leading-tight tracking-tight", tone.text, big ? "text-xl" : "text-sm")}>{award.title}</div>
                    <div className={clsx("mt-0.5 font-bold text-white", big ? "text-base" : "text-xs")}>{award.value}</div>
                    {big && <div className="mt-2 text-sm leading-snug text-gray-300">{award.description}</div>}
                    <div className="mt-2 flex flex-wrap items-center gap-1.5">
                        {award.winners.map(id => {
                            const m = members.get(id);
                            if (!m) return null;
                            return (
                                <span key={id} className={clsx("flex items-center gap-1.5 rounded-full py-0.5 pl-0.5 pr-2.5", id === highlight ? "bg-white text-black" : "bg-black/30 text-white")}>
                                    <Avatar src={m.avatar} name={m.name} size={20} />
                                    <span className="text-[11px] font-bold">{m.name}</span>
                                </span>
                            );
                        })}
                    </div>
                </div>
            </div>
        </motion.div>
    );
}

function RankChart({ history, total }: { history: { label: string; rank: number; cumulative: number }[]; total: number }) {
    if (history.length < 2) return null;
    const W = 320;
    const H = 150;
    const pad = { l: 22, r: 10, t: 10, b: 20 };
    const maxRank = Math.max(total, 2);
    const x = (i: number) => pad.l + (i / (history.length - 1)) * (W - pad.l - pad.r);
    const y = (rank: number) => pad.t + ((rank - 1) / (maxRank - 1)) * (H - pad.t - pad.b);
    const d = history.map((h, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(h.rank).toFixed(1)}`).join(" ");
    const area = `${d} L${x(history.length - 1)},${H - pad.b} L${x(0)},${H - pad.b} Z`;
    const last = history[history.length - 1];
    return (
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full overflow-visible" role="img" aria-label="Pozycja w klasyfikacji po każdej rundzie">
            <defs>
                <linearGradient id="rankFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#E60000" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#E60000" stopOpacity="0" />
                </linearGradient>
            </defs>
            {[1, Math.ceil(maxRank / 2), maxRank].map(r => (
                <g key={r}>
                    <line x1={pad.l} x2={W - pad.r} y1={y(r)} y2={y(r)} stroke="rgba(255,255,255,0.08)" strokeDasharray="3 4" />
                    <text x={pad.l - 6} y={y(r) + 3} textAnchor="end" fontSize="9" fill="#6B7280" fontWeight="700">
                        P{r}
                    </text>
                </g>
            ))}
            <motion.path d={area} fill="url(#rankFill)" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2, duration: 0.8 }} />
            <motion.path
                d={d}
                fill="none"
                stroke="#E60000"
                strokeWidth="2.5"
                strokeLinejoin="round"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.8, ease: "easeInOut", delay: 0.3 }}
            />
            <motion.circle cx={x(history.length - 1)} cy={y(last.rank)} r="5" fill="#fff" stroke="#E60000" strokeWidth="2.5" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 2.1, ...BOUNCY }} />
            <text x={pad.l} y={H - 4} fontSize="9" fill="#6B7280" fontWeight="700">
                {history[0].label}
            </text>
            <text x={W - pad.r} y={H - 4} fontSize="9" fill="#6B7280" fontWeight="700" textAnchor="end">
                {last.label}
            </text>
        </svg>
    );
}

/* ───────────────────────── Slides ───────────────────────── */
type SlideDef = { key: string; bg: [string, string, string]; render: () => React.ReactNode; confetti?: boolean };

function buildSlides(data: SeasonWrappedData, viewerName: string | null): SlideDef[] {
    const { group, me, awards, standings } = data;
    const members = new Map(data.members.map(m => [m.id, m]));
    const myAwards = me ? awards.filter(a => me.awardIds.includes(a.id)) : [];
    const champ = group.actualStandings[0];
    const slides: SlideDef[] = [];

    slides.push({
        key: "intro",
        bg: ["#2a0000", "#14002a", "#E60000"],
        render: () => (
            <Slide className="items-center text-center">
                <motion.div variants={pop} className="mb-6 flex h-20 w-20 items-center justify-center rounded-3xl border border-[#E60000]/40 bg-[#E60000]/20">
                    <Flag className="h-10 w-10 text-[#E60000]" />
                </motion.div>
                <Kicker>F1 Typy · Podsumowanie</Kicker>
                <motion.h1 variants={hero} className="text-[88px] font-black leading-[0.85] tracking-tighter text-white">
                    {data.year}
                </motion.h1>
                <motion.div variants={hero} className="mt-2 text-3xl font-black uppercase tracking-[0.2em] text-[#E60000]">
                    Wrapped
                </motion.div>
                <motion.p variants={item} className="mt-6 max-w-xs text-sm text-gray-400">
                    {viewerName ? `${viewerName}, sezon` : "Sezon"} dobiegł końca. {group.roundsCount} wyścigów, {group.sprintsCount} sprintów i {group.membersCount} graczy. Zobacz, jak poszło.
                </motion.p>
                <motion.div variants={item} className="mt-10 flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[11px] font-bold text-gray-400">
                    Stuknij, aby kontynuować
                    <motion.span animate={{ x: [0, 6, 0] }} transition={{ duration: 1.2, repeat: Infinity }}>
                        <ChevronRight className="h-3.5 w-3.5 text-[#E60000]" />
                    </motion.span>
                </motion.div>
            </Slide>
        ),
    });

    slides.push({
        key: "group-numbers",
        bg: ["#001a2a", "#0D0D0D", "#0EA5E9"],
        render: () => (
            <Slide>
                <Kicker color="text-sky-400">Sezon w liczbach</Kicker>
                <motion.h2 variants={item} className="mb-6 text-4xl font-black leading-none tracking-tight text-white">
                    Razem zrobiliśmy <span className="text-sky-400">sporo hałasu</span>.
                </motion.h2>
                <div className="grid grid-cols-2 gap-3">
                    <StatTile label="Oddane typy" value={<Counter to={group.totalVotesCast} />} sub="pozycji kierowców" />
                    <StatTile label="Zdobyte punkty" value={<Counter to={group.totalPoints} delay={150} />} sub="przez całą grupę" />
                    <StatTile label="Idealne trafienia" value={<Counter to={group.totalPerfects} delay={300} />} sub="pozycja co do joty" />
                    <StatTile label="Średnio / GP" value={<Counter to={group.avgPerRace} delay={450} />} sub="pkt na gracza" />
                </div>
            </Slide>
        ),
    });

    if (champ) {
        slides.push({
            key: "real-champ",
            bg: ["#2a1a00", "#0D0D0D", "#F59E0B"],
            render: () => (
                <Slide className="items-center text-center">
                    <Kicker color="text-amber-400">Mistrz świata {data.year}</Kicker>
                    <motion.div variants={pop} className="mb-4 text-6xl">
                        🏆
                    </motion.div>
                    <motion.h2 variants={hero} className="text-5xl font-black uppercase leading-[0.9] tracking-tight text-white">
                        {champ.driver}
                    </motion.h2>
                    <motion.div variants={item} className="mt-2 text-sm font-bold uppercase tracking-widest text-amber-300/80">
                        {champ.team} · {champ.points} pkt · {champ.wins} {champ.wins === 1 ? "wygrana" : "wygranych"}
                    </motion.div>
                    <div className="mt-8 w-full space-y-2">
                        {group.actualStandings.slice(1, 3).map((d, i) => (
                            <motion.div key={d.driver} variants={item} className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-2.5">
                                <span className="text-sm font-black text-gray-400">P{i + 2}</span>
                                <span className="flex-1 px-3 text-left text-sm font-bold text-white">{d.driver}</span>
                                <span className="text-sm font-black tabular-nums text-gray-300">{d.points}</span>
                            </motion.div>
                        ))}
                    </div>
                    <motion.p variants={item} className="mt-6 text-sm text-gray-400">
                        {group.championPickedBy > 0 ? (
                            <>
                                Przed sezonem przewidziało to <span className="font-black text-amber-300">{group.championPickedBy}</span> z {group.membersCount} graczy.
                            </>
                        ) : (
                            <>Nikt z nas nie przewidział tego przed sezonem. Ups.</>
                        )}
                    </motion.p>
                    <motion.p variants={item} className="mt-1 text-[10px] text-gray-600">
                        Klasyfikacja wyliczona z wyników wyścigów i sprintów w aplikacji
                    </motion.p>
                </Slide>
            ),
        });
    }

    slides.push({
        key: "group-picks",
        bg: ["#1a002a", "#0D0D0D", "#8B5CF6"],
        render: () => (
            <Slide>
                <Kicker color="text-purple-400">Na kogo stawialiśmy</Kicker>
                {group.mostPickedWinner && (
                    <motion.div variants={item} className="mb-6">
                        <div className="text-sm text-gray-400">Najczęściej typowany zwycięzca</div>
                        <div className="text-4xl font-black leading-tight tracking-tight text-white">{group.mostPickedWinner.driver}</div>
                        <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/10">
                            <motion.div
                                className="h-full rounded-full bg-[#E60000]"
                                initial={{ width: 0 }}
                                animate={{ width: `${group.mostPickedWinner.percent}%` }}
                                transition={{ delay: 0.6, duration: 1.2, ease: "easeOut" }}
                            />
                        </div>
                        <div className="mt-1 text-xs font-bold text-purple-300">
                            {group.mostPickedWinner.count}× na P1 · {group.mostPickedWinner.percent}% wszystkich typów na zwycięzcę
                        </div>
                    </motion.div>
                )}
                <div className="grid grid-cols-2 gap-3">
                    {group.underrated && (
                        <StatTile label="📈 Niedoceniany" value={<span className="text-xl">{group.underrated.driver}</span>} sub={`średnio ${group.underrated.diff} poz. lepiej niż typowaliśmy`} />
                    )}
                    {group.overrated && (
                        <StatTile label="📉 Przeceniany" value={<span className="text-xl">{group.overrated.driver}</span>} sub={`średnio ${group.overrated.diff} poz. gorzej niż typowaliśmy`} />
                    )}
                    {group.hardestRace && <StatTile label="🤯 Najtrudniejszy GP" value={<span className="text-xl">{group.hardestRace.label}</span>} sub={`śr. ${group.hardestRace.avg} pkt`} />}
                    {group.easiestRace && <StatTile label="😎 Najłatwiejszy GP" value={<span className="text-xl">{group.easiestRace.label}</span>} sub={`śr. ${group.easiestRace.avg} pkt`} />}
                </div>
            </Slide>
        ),
    });

    if (me) {
        slides.push({
            key: "my-points",
            bg: ["#2a0000", "#0D0D0D", "#E60000"],
            confetti: me.rank <= 3,
            render: () => (
                <Slide className="items-center text-center">
                    <Kicker>Twój sezon</Kicker>
                    <motion.div variants={item} className="text-sm text-gray-400">
                        Łącznie na Twoim koncie
                    </motion.div>
                    <motion.div variants={hero} className="my-1 text-[96px] font-black leading-none tracking-tighter text-white tabular-nums">
                        <Counter to={me.points} duration={2200} />
                    </motion.div>
                    <motion.div variants={item} className="text-lg font-black uppercase tracking-widest text-[#E60000]">
                        punktów
                    </motion.div>
                    <motion.div variants={pop} className="mt-6 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-3">
                        <Trophy className="h-6 w-6 text-amber-400" />
                        <div className="text-left">
                            <div className="text-2xl font-black text-white">
                                P{me.rank} <span className="text-base text-gray-500">/ {me.totalMembers}</span>
                            </div>
                            <div className="text-[11px] font-bold text-gray-400">{me.totalMembers > 1 ? `lepiej niż ${me.beatPercent}% grupy` : "w klasyfikacji"}</div>
                        </div>
                    </motion.div>
                    <div className="mt-6 grid w-full grid-cols-3 gap-2">
                        <StatTile label="Idealne" value={<Counter to={me.perfects} delay={600} />} />
                        <StatTile label="Śr./runda" value={<Counter to={me.avgPerRound} decimals={1} delay={750} />} />
                        <StatTile label="Wygrane rundy" value={<Counter to={me.roundWins} delay={900} />} />
                    </div>
                </Slide>
            ),
        });

        slides.push({
            key: "my-journey",
            bg: ["#1a0505", "#0D0D0D", "#E60000"],
            render: () => (
                <Slide>
                    <Kicker>Twoja droga przez sezon</Kicker>
                    <motion.h2 variants={item} className="mb-4 text-3xl font-black leading-tight tracking-tight text-white">
                        {me.bestRank === me.worstRank ? (
                            <>Cały sezon na P{me.bestRank}. Stabilność!</>
                        ) : (
                            <>
                                Od <span className="text-[#E60000]">P{me.worstRank}</span> do <span className="text-emerald-400">P{me.bestRank}</span> — i meta na P{me.rank}.
                            </>
                        )}
                    </motion.h2>
                    <motion.div variants={item} className="rounded-2xl border border-white/10 bg-black/30 p-3">
                        <RankChart history={me.history} total={me.totalMembers} />
                    </motion.div>
                    <div className="mt-4 grid grid-cols-2 gap-3">
                        {me.best && <StatTile label="🔥 Najlepszy weekend" value={<span>{me.best.points} pkt</span>} sub={me.best.label} />}
                        {me.worst && <StatTile label="🥶 Najsłabszy weekend" value={<span>{me.worst.points} pkt</span>} sub={me.worst.label} />}
                    </div>
                    {me.fallbackRounds > 0 && (
                        <motion.p variants={item} className="mt-3 text-xs text-gray-500">
                            W {me.fallbackRounds} {me.fallbackRounds === 1 ? "wyścigu" : "wyścigach"} punktowały za Ciebie typy sezonowe 😴
                        </motion.p>
                    )}
                </Slide>
            ),
        });

        slides.push({
            key: "my-drivers",
            bg: ["#00221a", "#0D0D0D", "#10B981"],
            render: () => (
                <Slide>
                    <Kicker color="text-emerald-400">Twoi kierowcy</Kicker>
                    {me.favouriteP1Pick && (
                        <motion.div variants={item} className="mb-5">
                            <div className="text-sm text-gray-400">Twój ulubiony typ na zwycięzcę</div>
                            <div className="text-4xl font-black leading-tight tracking-tight text-white">{me.favouriteP1Pick.driver}</div>
                            <div className="mt-1 text-sm font-bold text-emerald-300">
                                {me.favouriteP1Pick.count} z {me.favouriteP1Pick.total} wyścigów ·{" "}
                                {me.favouriteP1Pick.actualWins > 0 ? `wygrał ${me.favouriteP1Pick.actualWins}× z Twoim typem` : "ani razu nie wygrał z Twoim typem 💔"}
                            </div>
                        </motion.div>
                    )}
                    <div className="space-y-3">
                        {me.bestDriver && (
                            <motion.div variants={item} className="flex items-center gap-4 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4">
                                <div className="text-3xl">🤝</div>
                                <div>
                                    <div className="text-[9px] font-black uppercase tracking-[0.25em] text-emerald-300">Najlepszy wspólnik</div>
                                    <div className="text-lg font-black text-white">{me.bestDriver.driver}</div>
                                    <div className="text-xs text-gray-400">{me.bestDriver.points} pkt z typów na niego</div>
                                </div>
                            </motion.div>
                        )}
                        {me.nemesisDriver && (
                            <motion.div variants={item} className="flex items-center gap-4 rounded-2xl border border-red-500/30 bg-red-500/10 p-4">
                                <div className="text-3xl">😈</div>
                                <div>
                                    <div className="text-[9px] font-black uppercase tracking-[0.25em] text-red-300">Twój nemezis</div>
                                    <div className="text-lg font-black text-white">{me.nemesisDriver.driver}</div>
                                    <div className="text-xs text-gray-400">mylił Cię średnio o {me.nemesisDriver.avgError} pozycji</div>
                                </div>
                            </motion.div>
                        )}
                    </div>
                </Slide>
            ),
        });

        if (me.seasonPrediction) {
            const sp = me.seasonPrediction;
            slides.push({
                key: "my-season-pred",
                bg: ["#1a1400", "#0D0D0D", "#F59E0B"],
                render: () => (
                    <Slide>
                        <Kicker color="text-amber-400">Typy przedsezonowe vs. rzeczywistość</Kicker>
                        <motion.h2 variants={item} className="mb-1 text-3xl font-black leading-tight tracking-tight text-white">
                            {sp.championCorrect ? (
                                <>
                                    Trafione! <span className="text-amber-400">{sp.predictedChampion}</span> mistrzem 🔮
                                </>
                            ) : (
                                <>
                                    Twój typ na mistrza: <span className="text-amber-400">{sp.predictedChampion}</span>…
                                </>
                            )}
                        </motion.h2>
                        <motion.p variants={item} className="mb-4 text-sm text-gray-400">
                            {sp.exact} idealnych pozycji, {sp.close} w granicach ±2 · P{sp.rankInGroup} w grupie za trafność
                        </motion.p>
                        <div className="space-y-1.5">
                            {sp.top.map(t => {
                                const diff = t.actualPos == null ? null : t.actualPos - t.pos;
                                return (
                                    <motion.div key={t.pos} variants={item} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2">
                                        <span className="w-7 text-sm font-black text-gray-500">P{t.pos}</span>
                                        <span className="flex-1 truncate text-sm font-bold text-white">{t.driver}</span>
                                        <span
                                            className={clsx(
                                                "rounded-md px-2 py-0.5 text-[11px] font-black tabular-nums",
                                                diff === 0 ? "bg-emerald-500/20 text-emerald-300" : diff != null && Math.abs(diff) <= 2 ? "bg-amber-500/20 text-amber-300" : "bg-white/10 text-gray-400",
                                            )}
                                        >
                                            {t.actualPos == null ? "—" : `P${t.actualPos}`}
                                        </span>
                                    </motion.div>
                                );
                            })}
                        </div>
                        {me.seasonExtras.length > 0 && (
                            <div className="mt-4 space-y-1.5">
                                {me.seasonExtras.map(e => (
                                    <motion.div key={e.label} variants={item} className="flex items-center justify-between gap-2 text-xs">
                                        <span className="text-gray-400">{e.label}</span>
                                        <span className={clsx("font-bold", e.correct ? "text-emerald-400" : "text-gray-500")}>
                                            {e.correct ? "✓" : "✗"} {e.predicted}
                                        </span>
                                    </motion.div>
                                ))}
                            </div>
                        )}
                    </Slide>
                ),
            });
        }

        slides.push({
            key: "persona",
            bg: ["#2a0016", "#0D0D0D", "#EC4899"],
            render: () => (
                <Slide className="items-center text-center">
                    <Kicker color="text-pink-400">Twój typ gracza</Kicker>
                    <motion.div variants={pop} className="mb-4 flex h-32 w-32 items-center justify-center rounded-[2rem] border border-pink-500/30 bg-pink-500/10 text-7xl">
                        {me.persona.emoji}
                    </motion.div>
                    <motion.h2 variants={hero} className="text-5xl font-black uppercase leading-[0.9] tracking-tight text-white">
                        {me.persona.title}
                    </motion.h2>
                    <motion.p variants={item} className="mt-4 max-w-xs text-base text-gray-300">
                        {me.persona.description}
                    </motion.p>
                    <motion.div variants={item} className="mt-6 flex flex-wrap justify-center gap-2 text-[11px] font-bold">
                        <span className="rounded-full bg-white/10 px-3 py-1 text-gray-300">śr. odchylenie {me.avgDeviation} poz.</span>
                        {me.bonusP1Count > 0 && <span className="rounded-full bg-white/10 px-3 py-1 text-gray-300">{me.bonusP1Count}× trafiony zwycięzca</span>}
                        {me.extrasPoints > 0 && <span className="rounded-full bg-white/10 px-3 py-1 text-gray-300">{me.extrasPoints} pkt z dodatków</span>}
                        {me.sprintPoints > 0 && <span className="rounded-full bg-white/10 px-3 py-1 text-gray-300">{me.sprintPoints} pkt ze sprintów</span>}
                    </motion.div>
                </Slide>
            ),
        });

        if (myAwards.length) {
            slides.push({
                key: "my-awards",
                bg: ["#2a1a00", "#1a0028", "#FFD700"],
                confetti: true,
                render: () => (
                    <Slide>
                        <Kicker color="text-amber-300">{myAwards.length > 1 ? "Twoje wyróżnienia" : "Twoje wyróżnienie"}</Kicker>
                        <motion.h2 variants={item} className="mb-5 text-3xl font-black leading-tight tracking-tight text-white">
                            Ten sezon zapamiętamy dzięki Tobie.
                        </motion.h2>
                        <div className="-mx-1 max-h-[62dvh] space-y-3 overflow-y-auto px-1 pb-2">
                            {myAwards.map(a => (
                                <AwardCard key={a.id} award={a} members={members} highlight={data.viewerId} big />
                            ))}
                        </div>
                    </Slide>
                ),
            });
        }
    }

    slides.push({
        key: "gala",
        bg: ["#14002a", "#0D0D0D", "#8B5CF6"],
        render: () => (
            <Slide className="justify-start">
                <Kicker color="text-purple-300">Gala nagród {data.year}</Kicker>
                <motion.h2 variants={item} className="mb-4 text-3xl font-black leading-tight tracking-tight text-white">
                    Każdy dostał swoją statuetkę 🏅
                </motion.h2>
                <div className="-mx-1 flex-1 space-y-2.5 overflow-y-auto overscroll-contain px-1 pb-6" data-scroll>
                    {awards.map(a => (
                        <AwardCard key={a.id} award={a} members={members} highlight={data.viewerId} />
                    ))}
                </div>
            </Slide>
        ),
    });

    slides.push({
        key: "standings",
        bg: ["#2a0000", "#0D0D0D", "#F59E0B"],
        confetti: true,
        render: () => {
            const podium = standings.slice(0, 3);
            const order = [podium[1], podium[0], podium[2]].filter(Boolean);
            const heights = { 1: "h-28", 2: "h-20", 3: "h-14" } as Record<number, string>;
            return (
                <Slide className="justify-start">
                    <Kicker color="text-amber-400">Klasyfikacja końcowa</Kicker>
                    <div className="mb-4 mt-2 flex items-end justify-center gap-3">
                        {order.map(s => (
                            <motion.div key={s.userId} variants={pop} className="flex w-24 flex-col items-center">
                                <Avatar src={s.avatar} name={s.name} size={s.rank === 1 ? 60 : 48} ring={s.rank === 1 ? "ring-4 ring-amber-400" : "ring-2 ring-white/30"} />
                                <div className="mt-1 w-full truncate text-center text-xs font-black text-white">{s.name}</div>
                                <div className="text-[11px] font-bold tabular-nums text-gray-400">{s.points} pkt</div>
                                <div
                                    className={clsx(
                                        "mt-1 flex w-full items-start justify-center rounded-t-xl pt-2 text-2xl font-black",
                                        heights[Math.min(s.rank, 3)],
                                        s.rank === 1 ? "bg-gradient-to-b from-amber-400 to-amber-600 text-black" : s.rank === 2 ? "bg-gradient-to-b from-gray-300 to-gray-500 text-black" : "bg-gradient-to-b from-orange-700 to-orange-900 text-white",
                                    )}
                                >
                                    {s.rank}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                    <div className="-mx-1 flex-1 space-y-1.5 overflow-y-auto overscroll-contain px-1 pb-6" data-scroll>
                        {standings.slice(3).map(s => (
                            <motion.div
                                key={s.userId}
                                variants={item}
                                className={clsx("flex items-center gap-3 rounded-xl border px-3 py-2", s.userId === data.viewerId ? "border-[#E60000]/60 bg-[#E60000]/15" : "border-white/10 bg-white/[0.04]")}
                            >
                                <span className="w-6 text-sm font-black text-gray-500">{s.rank}</span>
                                <Avatar src={s.avatar} name={s.name} size={28} />
                                <span className="flex-1 truncate text-sm font-bold text-white">{s.name}</span>
                                <span className="text-sm font-black tabular-nums text-gray-300">{s.points}</span>
                            </motion.div>
                        ))}
                    </div>
                </Slide>
            );
        },
    });

    slides.push({
        key: "outro",
        bg: ["#2a0000", "#14002a", "#E60000"],
        render: () => {
            const topAward = myAwards[0];
            return (
                <Slide className="items-center text-center">
                    {me ? (
                        <motion.div variants={pop} className="relative w-full overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-[#E60000]/30 via-black/40 to-purple-700/30 p-6 text-left">
                            <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-[#E60000]/30 blur-2xl" />
                            <div className="relative">
                                <div className="text-[10px] font-black uppercase tracking-[0.35em] text-[#E60000]">F1 Typy · Sezon {data.year}</div>
                                <div className="mt-1 text-2xl font-black text-white">{viewerName}</div>
                                <div className="mt-4 grid grid-cols-3 gap-3">
                                    <div>
                                        <div className="text-[9px] font-black uppercase tracking-widest text-gray-400">Pozycja</div>
                                        <div className="text-3xl font-black text-white">P{me.rank}</div>
                                    </div>
                                    <div>
                                        <div className="text-[9px] font-black uppercase tracking-widest text-gray-400">Punkty</div>
                                        <div className="text-3xl font-black text-white">{me.points}</div>
                                    </div>
                                    <div>
                                        <div className="text-[9px] font-black uppercase tracking-widest text-gray-400">Idealne</div>
                                        <div className="text-3xl font-black text-white">{me.perfects}</div>
                                    </div>
                                </div>
                                <div className="mt-4 flex items-center gap-2 rounded-xl bg-black/30 px-3 py-2 text-sm">
                                    <span className="text-xl">{me.persona.emoji}</span>
                                    <span className="font-bold text-white">{me.persona.title}</span>
                                </div>
                                {topAward && (
                                    <div className="mt-2 flex items-center gap-2 rounded-xl bg-black/30 px-3 py-2 text-sm">
                                        <span className="text-xl">{topAward.emoji}</span>
                                        <span className="font-bold text-white">{topAward.title}</span>
                                        {myAwards.length > 1 && <span className="ml-auto text-xs font-bold text-gray-400">+{myAwards.length - 1}</span>}
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    ) : (
                        <motion.div variants={pop} className="text-7xl">
                            🏁
                        </motion.div>
                    )}
                    <motion.h2 variants={hero} className="mt-8 text-4xl font-black uppercase leading-[0.9] tracking-tight text-white">
                        Do zobaczenia <br />
                        <span className="text-[#E60000]">w {data.year + 1}</span>
                    </motion.h2>
                    <motion.p variants={item} className="mt-3 text-sm text-gray-400">
                        Dzięki za wspólny sezon. Światła zgasną znowu w marcu.
                    </motion.p>
                </Slide>
            );
        },
    });

    return slides;
}

/* ───────────────────────── Main ───────────────────────── */
export default function SeasonWrappedContent() {
    const router = useRouter();
    const [result, setResult] = useState<SeasonWrappedResult | null>(null);
    const [error, setError] = useState(false);
    const [index, setIndex] = useState(0);
    const [dir, setDir] = useState(1);
    const touch = useRef({ x: 0, y: 0, moved: false });

    useEffect(() => {
        getSeasonWrappedData()
            .then(setResult)
            .catch(() => setError(true));
    }, []);

    const data = result?.status === "ok" ? result.data : null;
    const viewerName = data?.me ? data.standings.find(s => s.userId === data.viewerId)?.name ?? null : null;
    const slides = useMemo(() => (data ? buildSlides(data, viewerName) : []), [data, viewerName]);
    const total = slides.length;
    const exitPath = result?.status === "ok" && result.viewerIsAdmin ? "/admin" : "/leaderboard";

    const go = useCallback(
        (delta: number) => {
            setIndex(i => {
                const next = Math.min(Math.max(i + delta, 0), total - 1);
                if (next !== i) setDir(delta);
                return next;
            });
        },
        [total],
    );

    useEffect(() => {
        const h = (e: KeyboardEvent) => {
            if (e.key === "ArrowRight" || e.key === " ") {
                e.preventDefault();
                go(1);
            } else if (e.key === "ArrowLeft") {
                e.preventDefault();
                go(-1);
            } else if (e.key === "Escape") router.push(exitPath);
        };
        window.addEventListener("keydown", h);
        return () => window.removeEventListener("keydown", h);
    }, [go, router, exitPath]);

    if (error || (result && result.status !== "ok")) {
        const notFinished = result?.status === "not_finished";
        return (
            <div className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[#0D0D0D] p-8 text-center">
                <div className="mb-4 text-6xl">{notFinished ? "⏳" : "🏁"}</div>
                <p className="text-xl font-black text-white">{notFinished ? "Sezon jeszcze trwa" : "Nie udało się wczytać podsumowania"}</p>
                <p className="mt-2 max-w-xs text-sm text-gray-500">
                    {notFinished ? "Podsumowanie sezonu pojawi się, gdy administrator zakończy ostatni wyścig i zamknie sezon." : "Spróbuj ponownie za chwilę."}
                </p>
                <button onClick={() => router.push("/calendar")} className="mt-8 rounded-xl bg-[#E60000] px-8 py-3 font-bold text-white">
                    Wróć
                </button>
            </div>
        );
    }

    if (!data) {
        return (
            <div className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[#0D0D0D]">
                <motion.div className="h-16 w-16 rounded-full border-2 border-[#E60000]/20 border-t-[#E60000]" animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }} />
                <motion.p className="mt-8 text-[10px] font-black uppercase tracking-[0.4em] text-[#E60000]" animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 1.6, repeat: Infinity }}>
                    Podliczamy cały sezon…
                </motion.p>
            </div>
        );
    }

    const current = slides[index];
    const isLast = index === total - 1;

    const onTouchStart = (e: React.TouchEvent) => {
        touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY, moved: false };
    };
    const onTouchEnd = (e: React.TouchEvent) => {
        const dx = e.changedTouches[0].clientX - touch.current.x;
        const dy = e.changedTouches[0].clientY - touch.current.y;
        if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) {
            touch.current.moved = true;
            go(dx < 0 ? 1 : -1);
        } else if (Math.abs(dy) > 10) {
            touch.current.moved = true; // vertical scroll inside a list — not a tap
        }
    };
    const onClick = (e: React.MouseEvent) => {
        if (touch.current.moved) {
            touch.current.moved = false;
            return;
        }
        if ((e.target as HTMLElement).closest("button, a, [data-scroll]")) return;
        go(e.clientX < window.innerWidth * 0.3 ? -1 : 1);
    };

    return (
        <div
            className="fixed inset-0 z-[200] select-none overflow-hidden bg-[#0D0D0D] text-white"
            style={{ height: "100dvh" }}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
            onClick={onClick}
        >
            {/* progress */}
            <div className="absolute left-0 right-0 top-0 z-50 flex gap-1 px-3 pt-[max(env(safe-area-inset-top),10px)]">
                {slides.map((s, i) => (
                    <div key={s.key} className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/15">
                        <motion.div className="h-full rounded-full bg-white" initial={false} animate={{ width: i <= index ? "100%" : "0%" }} transition={{ duration: 0.4 }} />
                    </div>
                ))}
            </div>

            <button
                onClick={e => {
                    e.stopPropagation();
                    router.push(exitPath);
                }}
                aria-label="Zamknij"
                className="absolute right-3 z-50 flex h-9 w-9 items-center justify-center rounded-full bg-white/10 backdrop-blur-md hover:bg-white/20"
                style={{ top: "calc(max(env(safe-area-inset-top), 10px) + 14px)" }}
            >
                <X className="h-4 w-4" />
            </button>

            <AnimatePresence mode="popLayout" initial={false} custom={dir}>
                <motion.div
                    key={current.key}
                    className="absolute inset-0"
                    custom={dir}
                    initial={{ opacity: 0, x: dir * 60, scale: 0.98 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: dir * -60, scale: 0.98 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                    <Backdrop from={current.bg[0]} to={current.bg[1]} accent={current.bg[2]} />
                    {current.confetti && <Confetti />}
                    {current.render()}
                </motion.div>
            </AnimatePresence>

            {/* desktop arrows */}
            <div className="pointer-events-none absolute inset-x-0 bottom-5 z-50 flex items-center justify-center gap-3">
                <button
                    onClick={e => {
                        e.stopPropagation();
                        go(-1);
                    }}
                    disabled={index === 0}
                    aria-label="Poprzedni slajd"
                    className="pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full bg-white/10 backdrop-blur-md transition hover:bg-white/20 disabled:opacity-0"
                >
                    <ChevronLeft className="h-5 w-5" />
                </button>
                <span className="text-[10px] font-bold tabular-nums text-gray-500">
                    {index + 1} / {total}
                </span>
                {isLast ? (
                    <button
                        onClick={e => {
                            e.stopPropagation();
                            setDir(-1);
                            setIndex(0);
                        }}
                        aria-label="Od początku"
                        className="pointer-events-auto flex h-10 items-center gap-2 rounded-full bg-[#E60000] px-4 text-xs font-black uppercase tracking-wider"
                    >
                        <RotateCcw className="h-4 w-4" /> Jeszcze raz
                    </button>
                ) : (
                    <button
                        onClick={e => {
                            e.stopPropagation();
                            go(1);
                        }}
                        aria-label="Następny slajd"
                        className="pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full bg-white/10 backdrop-blur-md transition hover:bg-white/20"
                    >
                        <ChevronRight className="h-5 w-5" />
                    </button>
                )}
            </div>
        </div>
    );
}
