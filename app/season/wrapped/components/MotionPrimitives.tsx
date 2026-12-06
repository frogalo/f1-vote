"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { clsx } from "clsx";
import {
    Activity,
    Award,
    Brain,
    Compass,
    Crosshair,
    Crown,
    Dices,
    Eye,
    Flag,
    Flame,
    Gauge,
    Handshake,
    Heart,
    Megaphone,
    Medal,
    Radio,
    Rocket,
    Ruler,
    Shield,
    Snowflake,
    Sparkles,
    TrendingDown,
    TrendingUp,
    Trophy,
    Wind,
    Zap,
} from "lucide-react";
import type { SWAward, SWRoundPoint } from "@/lib/seasonWrapped";

/* ───────────────────────── Motion Choreography ───────────────────────── */
export const EASE_EXPO = [0.16, 1, 0.3, 1] as const;
export const SPRING_SNAP = { type: "spring", stiffness: 320, damping: 28, mass: 0.9 } as const;
export const SPRING_HEAVY = { type: "spring", stiffness: 150, damping: 22 } as const;

export const slideStagger: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.085, delayChildren: 0.12 } },
};

export const riseItem: Variants = {
    hidden: { opacity: 0, y: 26, filter: "blur(6px)" },
    visible: {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transition: { duration: 0.55, ease: EASE_EXPO },
    },
};

export const punchItem: Variants = {
    hidden: { opacity: 0, scale: 0.78, y: 18 },
    visible: {
        opacity: 1,
        scale: 1,
        y: 0,
        transition: { duration: 0.5, ease: EASE_EXPO },
    },
};

export const maskHeadline: Variants = {
    hidden: { opacity: 0, y: "100%", skewY: 2 },
    visible: {
        opacity: 1,
        y: "0%",
        skewY: 0,
        transition: { duration: 0.65, ease: EASE_EXPO },
    },
};

export const TONE_STYLES: Record<
    SWAward["tone"],
    { text: string; bg: string; border: string; accent: string; chipBg: string }
> = {
    gold: {
        text: "text-amber-300",
        bg: "bg-amber-400/12",
        border: "border-amber-400/35",
        accent: "#FFB800",
        chipBg: "bg-amber-400/20",
    },
    red: {
        text: "text-red-300",
        bg: "bg-red-500/12",
        border: "border-red-500/35",
        accent: "#E60000",
        chipBg: "bg-red-500/20",
    },
    purple: {
        text: "text-purple-200",
        bg: "bg-purple-500/14",
        border: "border-purple-400/35",
        accent: "#A855F7",
        chipBg: "bg-purple-500/20",
    },
    blue: {
        text: "text-sky-200",
        bg: "bg-sky-500/14",
        border: "border-sky-400/35",
        accent: "#00C8FF",
        chipBg: "bg-sky-500/20",
    },
    green: {
        text: "text-emerald-200",
        bg: "bg-emerald-500/14",
        border: "border-emerald-400/35",
        accent: "#10B981",
        chipBg: "bg-emerald-500/20",
    },
    amber: {
        text: "text-orange-200",
        bg: "bg-orange-500/14",
        border: "border-orange-400/35",
        accent: "#FF6B00",
        chipBg: "bg-orange-500/20",
    },
    pink: {
        text: "text-pink-200",
        bg: "bg-pink-500/14",
        border: "border-pink-400/35",
        accent: "#EC4899",
        chipBg: "bg-pink-500/20",
    },
    cyan: {
        text: "text-cyan-200",
        bg: "bg-cyan-500/14",
        border: "border-cyan-400/35",
        accent: "#06B6D4",
        chipBg: "bg-cyan-500/20",
    },
    gray: {
        text: "text-zinc-200",
        bg: "bg-white/8",
        border: "border-white/20",
        accent: "#A1A1AA",
        chipBg: "bg-white/15",
    },
};

/* ───────────────────────── Deterministic PRNG ───────────────────────── */
const prand = (i: number, k: number) => {
    const s = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
    return s - Math.floor(s);
};

/* ───────────────────────── F1 5-Lights Starting Gantry ───────────────────────── */
export function StartingLightsGantry({ onLightsOut }: { onLightsOut?: () => void }) {
    const reduced = useReducedMotion();
    const [litCount, setLitCount] = useState(0);
    const [lightsOut, setLightsOut] = useState(false);

    useEffect(() => {
        if (reduced) {
            onLightsOut?.();
            return;
        }
        const timers: ReturnType<typeof setTimeout>[] = [];
        for (let i = 1; i <= 5; i++) {
            timers.push(setTimeout(() => setLitCount(i), i * 190));
        }
        timers.push(
            setTimeout(() => {
                setLitCount(0);
                setLightsOut(true);
                onLightsOut?.();
            }, 5 * 190 + 340),
        );
        return () => timers.forEach(clearTimeout);
    }, [reduced, onLightsOut]);

    const effectiveLightsOut = Boolean(reduced) || lightsOut;
    const effectiveLitCount = reduced ? 0 : litCount;

    return (
        <div className="relative flex flex-col items-center">
            <div className="relative flex items-center gap-2.5 rounded-2xl border border-white/12 bg-[#111114]/95 px-4 py-3 shadow-[0_14px_34px_rgba(0,0,0,0.65)]">
                {/* Gantry bar top detail */}
                <div className="pointer-events-none absolute -top-2 left-1/2 h-2 w-24 -translate-x-1/2 rounded-t-md bg-white/10" />
                {[1, 2, 3, 4, 5].map(idx => {
                    const active = effectiveLitCount >= idx && !effectiveLightsOut;
                    return (
                        <div
                            key={idx}
                            className="flex flex-col items-center gap-1.5 rounded-lg bg-black/80 px-1.5 py-2 ring-1 ring-white/8"
                        >
                            {/* Upper dim standby bulb */}
                            <div className="h-2.5 w-2.5 rounded-full bg-zinc-800" />
                            {/* Main red ignition bulb */}
                            <motion.div
                                className="h-4 w-4 rounded-full"
                                animate={{
                                    backgroundColor: active ? "#FF1E1E" : effectiveLightsOut ? "#1D1D22" : "#241315",
                                    boxShadow: active
                                        ? "0 0 18px 4px rgba(255, 30, 30, 0.85), inset 0 0 6px rgba(255, 220, 220, 0.9)"
                                        : "0 0 0px 0px rgba(255, 30, 30, 0)",
                                    scale: active ? 1.08 : 1,
                                }}
                                transition={{ duration: 0.12 }}
                            />
                        </div>
                    );
                })}
            </div>
            <motion.div
                className="font-f1-mono mt-2.5 text-[10px] font-bold uppercase tracking-[0.26em]"
                animate={{
                    color: effectiveLightsOut ? "#22C55E" : effectiveLitCount > 0 ? "#FF5252" : "#A1A1AA",
                }}
            >
                {effectiveLightsOut
                    ? "ŚWIATŁA ZGASŁY · START"
                    : effectiveLitCount > 0
                      ? `SEKWENCJA ${effectiveLitCount}/5`
                      : "USTAWIENIE NA POLACH"}
            </motion.div>
        </div>
    );
}

/* ───────────────────────── Odometer Counter ───────────────────────── */
export function OdometerCounter({
    to,
    duration = 1500,
    delay = 0,
    decimals = 0,
    suffix = "",
}: {
    to: number;
    duration?: number;
    delay?: number;
    decimals?: number;
    suffix?: string;
}) {
    const reduced = useReducedMotion();
    const [val, setVal] = useState(0);

    useEffect(() => {
        if (reduced) return;
        let raf = 0;
        const timer = setTimeout(() => {
            const start = performance.now();
            const tick = (now: number) => {
                const p = Math.min((now - start) / duration, 1);
                const eased = 1 - Math.pow(1 - p, 4);
                setVal(to * eased);
                if (p < 1) raf = requestAnimationFrame(tick);
            };
            raf = requestAnimationFrame(tick);
        }, delay);
        return () => {
            clearTimeout(timer);
            cancelAnimationFrame(raf);
        };
    }, [to, duration, delay, reduced]);

    const displayVal = reduced ? to : val;
    const formatted = decimals
        ? displayVal.toFixed(decimals).replace(".", ",")
        : Math.round(displayVal).toLocaleString("pl-PL");

    return (
        <span className="tabular-nums">
            {formatted}
            {suffix}
        </span>
    );
}

/* ───────────────────────── Atmospheric Slide Stage Backdrop ───────────────────────── */
export type BackdropTheme =
    | "gantry"
    | "telemetry"
    | "championship"
    | "qualifying"
    | "quiz"
    | "crimson"
    | "sprint"
    | "emerald"
    | "crystal"
    | "persona"
    | "vault"
    | "gala"
    | "podium"
    | "finale";

const BACKDROP_PALETTES: Record<
    BackdropTheme,
    { bg: string; primary: string; secondary: string; streakColor: string }
> = {
    gantry: {
        bg: "linear-gradient(168deg, #210305 0%, #0A0A0D 54%, #120410 100%)",
        primary: "#E60000",
        secondary: "#FF5A36",
        streakColor: "rgba(230, 0, 0, 0.4)",
    },
    telemetry: {
        bg: "linear-gradient(165deg, #041529 0%, #070B14 58%, #041F2B 100%)",
        primary: "#00C8FF",
        secondary: "#2563EB",
        streakColor: "rgba(0, 200, 255, 0.35)",
    },
    championship: {
        bg: "linear-gradient(168deg, #241600 0%, #0D0A06 54%, #1F0F02 100%)",
        primary: "#FFB800",
        secondary: "#FF6B00",
        streakColor: "rgba(255, 184, 0, 0.35)",
    },
    qualifying: {
        bg: "linear-gradient(165deg, #1B062E 0%, #09070F 56%, #140821 100%)",
        primary: "#A855F7",
        secondary: "#D946EF",
        streakColor: "rgba(168, 85, 247, 0.35)",
    },
    quiz: {
        bg: "linear-gradient(165deg, #16062E 0%, #090A12 58%, #0E1F0A 100%)",
        primary: "#C026D3",
        secondary: "#A3E635",
        streakColor: "rgba(163, 230, 53, 0.32)",
    },
    crimson: {
        bg: "linear-gradient(168deg, #2E0205 0%, #0C0708 56%, #1C0308 100%)",
        primary: "#E60000",
        secondary: "#FF2E54",
        streakColor: "rgba(255, 46, 84, 0.42)",
    },
    sprint: {
        bg: "linear-gradient(168deg, #19070A 0%, #090A0F 55%, #071915 100%)",
        primary: "#E60000",
        secondary: "#10B981",
        streakColor: "rgba(230, 0, 0, 0.32)",
    },
    emerald: {
        bg: "linear-gradient(168deg, #022119 0%, #070C0B 56%, #051624 100%)",
        primary: "#10B981",
        secondary: "#06B6D4",
        streakColor: "rgba(16, 185, 129, 0.35)",
    },
    crystal: {
        bg: "linear-gradient(168deg, #211504 0%, #0B0A08 56%, #1A0E03 100%)",
        primary: "#F59E0B",
        secondary: "#10B981",
        streakColor: "rgba(245, 158, 11, 0.32)",
    },
    persona: {
        bg: "linear-gradient(165deg, #260417 0%, #0A0812 55%, #160524 100%)",
        primary: "#EC4899",
        secondary: "#8B5CF6",
        streakColor: "rgba(236, 72, 153, 0.38)",
    },
    vault: {
        bg: "linear-gradient(165deg, #241902 0%, #0D0914 56%, #1E072E 100%)",
        primary: "#FACC15",
        secondary: "#A855F7",
        streakColor: "rgba(250, 204, 21, 0.36)",
    },
    gala: {
        bg: "linear-gradient(168deg, #16072B 0%, #0A090F 56%, #110B1E 100%)",
        primary: "#8B5CF6",
        secondary: "#00C8FF",
        streakColor: "rgba(139, 92, 246, 0.3)",
    },
    podium: {
        bg: "linear-gradient(168deg, #2A0805 0%, #0D0A08 52%, #241702 100%)",
        primary: "#FFB800",
        secondary: "#E60000",
        streakColor: "rgba(255, 184, 0, 0.38)",
    },
    finale: {
        bg: "linear-gradient(168deg, #1E0306 0%, #09090D 54%, #150526 100%)",
        primary: "#E60000",
        secondary: "#A855F7",
        streakColor: "rgba(230, 0, 0, 0.32)",
    },
};

export function SlideStageBackdrop({
    theme,
    watermark,
    paused = false,
}: {
    theme: BackdropTheme;
    watermark?: string;
    paused?: boolean;
}) {
    const reduced = useReducedMotion();
    const palette = BACKDROP_PALETTES[theme];

    const streaks = useMemo(
        () => [
            { top: "18%", width: "42%", dur: "3.1s", delay: "0s" },
            { top: "46%", width: "58%", dur: "2.4s", delay: "0.7s" },
            { top: "76%", width: "36%", dur: "3.6s", delay: "1.4s" },
        ],
        [],
    );

    return (
        <div className="pointer-events-none absolute inset-0 overflow-hidden" style={{ background: palette.bg }}>
            {/* Top conic spotlight beam */}
            <motion.div
                className="absolute -top-24 left-1/2 h-[380px] w-[520px] -translate-x-1/2 rounded-full blur-[90px]"
                style={{ background: palette.primary, opacity: 0.22 }}
                animate={
                    reduced || paused
                        ? undefined
                        : { scale: [1, 1.12, 0.96, 1], opacity: [0.18, 0.26, 0.18] }
                }
                transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Lower counter-glow */}
            <motion.div
                className="absolute -bottom-28 right-[-60px] h-[300px] w-[300px] rounded-full blur-[90px]"
                style={{ background: palette.secondary, opacity: 0.16 }}
                animate={
                    reduced || paused
                        ? undefined
                        : { x: [0, -24, 16, 0], y: [0, -18, 12, 0] }
                }
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Kinetic speed streaks */}
            {!reduced && (theme === "gantry" || theme === "crimson" || theme === "qualifying" || theme === "podium") && (
                <div className="absolute inset-0 overflow-hidden opacity-60">
                    {streaks.map((s, idx) => (
                        <div
                            key={idx}
                            className="animate-speed-streak absolute left-0 h-[1.5px] rounded-full"
                            style={
                                {
                                    top: s.top,
                                    width: s.width,
                                    background: `linear-gradient(90deg, transparent 0%, ${palette.streakColor} 65%, transparent 100%)`,
                                    animationPlayState: paused ? "paused" : "running",
                                    "--streak-dur": s.dur,
                                    "--streak-delay": s.delay,
                                } as React.CSSProperties
                            }
                        />
                    ))}
                </div>
            )}

            {/* Geometric racing kerbs / corner telemetry ticks */}
            <svg
                className="absolute inset-0 h-full w-full opacity-[0.07]"
                viewBox="0 0 420 820"
                preserveAspectRatio="none"
                aria-hidden="true"
            >
                <path
                    d="M -20 120 Q 120 40, 260 150 T 460 110"
                    fill="none"
                    stroke={palette.primary}
                    strokeWidth="1.5"
                />
                <path
                    d="M -20 680 Q 160 760, 280 650 T 460 710"
                    fill="none"
                    stroke={palette.secondary}
                    strokeWidth="1.5"
                />
                <circle cx="380" cy="140" r="88" fill="none" stroke="white" strokeWidth="0.75" strokeDasharray="4 6" />
                <circle cx="40" cy="690" r="64" fill="none" stroke="white" strokeWidth="0.75" strokeDasharray="3 5" />
            </svg>

            {/* Giant kinetic background typography watermark */}
            {watermark && (
                <div className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none overflow-hidden opacity-[0.045]">
                    <div
                        className="font-f1-display whitespace-nowrap text-[170px] font-black italic uppercase leading-none tracking-tight text-white"
                        style={{ transform: "rotate(-7deg) translateX(-4%)" }}
                    >
                        {watermark} · {watermark}
                    </div>
                </div>
            )}
        </div>
    );
}

/* ───────────────────────── Metallic Champagne & Racing Confetti ───────────────────────── */
export function ConfettiBurst({ intense = false }: { intense?: boolean }) {
    const reduced = useReducedMotion();
    const count = intense ? 72 : 44;

    const pieces = useMemo(
        () =>
            Array.from({ length: count }, (_, i) => ({
                id: i,
                x: (prand(i, 1) - 0.5) * 440,
                yPeak: -(prand(i, 2) * 320 + 130),
                yEnd: prand(i, 7) * 360 + 220,
                rot: prand(i, 3) * 640 - 320,
                c: ["#E60000", "#FFB800", "#FFFFFF", "#00C8FF", "#10B981", "#A855F7"][i % 6],
                delay: prand(i, 4) * 0.35,
                w: prand(i, 5) * 7 + 4,
                h: prand(i, 6) * 11 + 5,
            })),
        [count],
    );

    if (reduced) return null;

    return (
        <div className="pointer-events-none absolute inset-0 z-40 overflow-hidden">
            {pieces.map(p => (
                <motion.div
                    key={p.id}
                    className="absolute left-1/2 top-[44%] rounded-[2px]"
                    style={{ width: p.w, height: p.h, backgroundColor: p.c }}
                    initial={{ x: 0, y: 0, opacity: 0, scale: 0, rotate: 0 }}
                    animate={{
                        x: p.x,
                        y: [0, p.yPeak, p.yEnd],
                        rotate: p.rot,
                        opacity: [0, 1, 1, 0],
                        scale: [0.2, 1, 0.9, 0.5],
                    }}
                    transition={{ duration: 2.4, delay: p.delay, ease: [0.16, 0.85, 0.35, 1] }}
                />
            ))}
        </div>
    );
}

/* ───────────────────────── Unified Geometric Icon Mapping (Zero Emoji Clutter) ───────────────────────── */
export function AwardBadgeIcon({ awardId, className = "h-5 w-5" }: { awardId: string; className?: string }) {
    if (awardId.startsWith("expert_")) return <Brain className={className} strokeWidth={2.2} />;
    if (awardId.startsWith("fan_")) return <Megaphone className={className} strokeWidth={2.2} />;
    if (awardId.startsWith("personal_")) return <Handshake className={className} strokeWidth={2.2} />;

    switch (awardId) {
        case "champion":
            return <Trophy className={className} strokeWidth={2.2} />;
        case "sniper":
            return <Crosshair className={className} strokeWidth={2.2} />;
        case "record":
            return <Flame className={className} strokeWidth={2.2} />;
        case "round_king":
            return <Medal className={className} strokeWidth={2.2} />;
        case "leader":
            return <Crown className={className} strokeWidth={2.2} />;
        case "oracle":
            return <Sparkles className={className} strokeWidth={2.2} />;
        case "podium":
            return <Award className={className} strokeWidth={2.2} />;
        case "extras":
            return <Dices className={className} strokeWidth={2.2} />;
        case "ruler":
            return <Ruler className={className} strokeWidth={2.2} />;
        case "chaos":
            return <Wind className={className} strokeWidth={2.2} />;
        case "steady":
            return <Snowflake className={className} strokeWidth={2.2} />;
        case "rollercoaster":
            return <Activity className={className} strokeWidth={2.2} />;
        case "cold_shower":
            return <Snowflake className={className} strokeWidth={2.2} />;
        case "lantern":
            return <Radio className={className} strokeWidth={2.2} />;
        case "sprinter":
            return <Zap className={className} strokeWidth={2.2} />;
        case "strong_start":
            return <Rocket className={className} strokeWidth={2.2} />;
        case "strong_finish":
            return <Flag className={className} strokeWidth={2.2} />;
        case "climber":
            return <TrendingUp className={className} strokeWidth={2.2} />;
        case "faller":
            return <TrendingDown className={className} strokeWidth={2.2} />;
        case "prophet":
            return <Eye className={className} strokeWidth={2.2} />;
        case "hipster":
            return <Sparkles className={className} strokeWidth={2.2} />;
        case "herd":
            return <Compass className={className} strokeWidth={2.2} />;
        case "autopilot":
            return <Shield className={className} strokeWidth={2.2} />;
        case "loyal":
            return <Heart className={className} strokeWidth={2.2} />;
        case "champ_called":
            return <Eye className={className} strokeWidth={2.2} />;
        default:
            return <Trophy className={className} strokeWidth={2.2} />;
    }
}

export function PersonaBadgeIcon({ title, className = "h-8 w-8" }: { title: string; className?: string }) {
    const key = title.toLowerCase();
    if (key.includes("inżynier")) return <Gauge className={className} strokeWidth={2} />;
    if (key.includes("strzelec")) return <Zap className={className} strokeWidth={2} />;
    if (key.includes("strateg")) return <Compass className={className} strokeWidth={2} />;
    if (key.includes("ryzykant")) return <Flame className={className} strokeWidth={2} />;
    if (key.includes("zimna")) return <Snowflake className={className} strokeWidth={2} />;
    if (key.includes("sercem")) return <Heart className={className} strokeWidth={2} />;
    if (key.includes("kanapy")) return <Shield className={className} strokeWidth={2} />;
    return <Flag className={className} strokeWidth={2} />;
}

/* ───────────────────────── Avatar ───────────────────────── */
export function DriverAvatar({
    src,
    name,
    size = 40,
    ring,
}: {
    src: string;
    name: string;
    size?: number;
    ring?: string;
}) {
    return (
        <img
            src={src}
            alt={name}
            width={size}
            height={size}
            className={clsx("shrink-0 rounded-full object-cover bg-zinc-900", ring)}
            style={{ width: size, height: size }}
        />
    );
}

/* ───────────────────────── Radial Telemetry Gauge ───────────────────────── */
export function RadialGauge({
    percent,
    size = 112,
    stroke = 8,
    color = "#E60000",
    label,
    valueText,
}: {
    percent: number;
    size?: number;
    stroke?: number;
    color?: string;
    label: string;
    valueText: string;
}) {
    const reduced = useReducedMotion();
    const r = (size - stroke) / 2;
    const circ = 2 * Math.PI * r;
    const clamped = Math.max(4, Math.min(100, percent));
    const targetOffset = circ * (1 - clamped / 100);

    return (
        <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
            <svg width={size} height={size} className="-rotate-90">
                <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={r}
                    fill="none"
                    stroke="rgba(255,255,255,0.1)"
                    strokeWidth={stroke}
                />
                <motion.circle
                    cx={size / 2}
                    cy={size / 2}
                    r={r}
                    fill="none"
                    stroke={color}
                    strokeWidth={stroke}
                    strokeLinecap="round"
                    strokeDasharray={circ}
                    initial={{ strokeDashoffset: reduced ? targetOffset : circ }}
                    animate={{ strokeDashoffset: targetOffset }}
                    transition={{ duration: 1.25, delay: 0.35, ease: EASE_EXPO }}
                />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="font-f1-display text-2xl font-black leading-none text-white tabular-nums">
                    {valueText}
                </span>
                <span className="mt-0.5 text-[9px] font-bold uppercase tracking-wider text-white/65">
                    {label}
                </span>
            </div>
        </div>
    );
}

/* ───────────────────────── Interactive Season Telemetry Chart ───────────────────────── */
export function TelemetryRankChart({
    history,
    totalMembers,
}: {
    history: SWRoundPoint[];
    totalMembers: number;
}) {
    const reduced = useReducedMotion();
    const [activeIdx, setActiveIdx] = useState<number>(history.length - 1);

    if (history.length < 2) return null;

    const W = 340;
    const H = 178;
    const pad = { l: 28, r: 16, t: 18, b: 26 };
    const maxRank = Math.max(totalMembers, 2);

    const x = (i: number) => pad.l + (i / (history.length - 1)) * (W - pad.l - pad.r);
    const y = (rank: number) => pad.t + ((rank - 1) / (maxRank - 1)) * (H - pad.t - pad.b);

    // Smooth quadratic-bezier telemetry line
    const pts = history.map((h, i) => ({ x: x(i), y: y(h.rank), h }));
    let smoothD = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
    for (let i = 1; i < pts.length; i++) {
        const prev = pts[i - 1];
        const curr = pts[i];
        const cx = ((prev.x + curr.x) / 2).toFixed(1);
        smoothD += ` C ${cx} ${prev.y.toFixed(1)}, ${cx} ${curr.y.toFixed(1)}, ${curr.x.toFixed(1)} ${curr.y.toFixed(1)}`;
    }
    const areaD = `${smoothD} L ${pts[pts.length - 1].x.toFixed(1)} ${H - pad.b} L ${pts[0].x.toFixed(1)} ${H - pad.b} Z`;

    const selected = pts[Math.min(activeIdx, pts.length - 1)];
    const gridRanks = Array.from(new Set([1, Math.ceil(maxRank / 2), maxRank]));

    return (
        <div className="w-full" data-interactive>
            {/* Active round live timing pill */}
            <div className="mb-2.5 flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-black/45 px-3 py-2">
                <div className="min-w-0">
                    <div className="font-f1-mono text-[10px] font-bold uppercase tracking-wider text-white/55">
                        Runda {selected.h.round} · {selected.h.label}
                    </div>
                    <div className="mt-0.5 flex items-baseline gap-2.5">
                        <span className="font-f1-display text-2xl font-black leading-none text-white tabular-nums">
                            P{selected.h.rank}
                        </span>
                        <span className="font-f1-mono text-xs font-bold text-emerald-400 tabular-nums">
                            +{selected.h.points} pkt
                        </span>
                        <span className="font-f1-mono text-[11px] text-white/55 tabular-nums">
                            ({selected.h.cumulative} razem)
                        </span>
                    </div>
                </div>
                <span className="font-f1-mono shrink-0 rounded-md bg-white/8 px-2 py-1 text-[9px] font-bold uppercase tracking-wider text-white/70">
                    Dotknij wykres
                </span>
            </div>

            <svg
                viewBox={`0 0 ${W} ${H}`}
                className="w-full overflow-visible"
                role="img"
                aria-label="Przebieg pozycji w klasyfikacji po każdej rundzie"
            >
                <defs>
                    <linearGradient id="telemetryAreaGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#E60000" stopOpacity="0.42" />
                        <stop offset="100%" stopColor="#E60000" stopOpacity="0.02" />
                    </linearGradient>
                    <linearGradient id="telemetryLineGrad" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#FF5A36" />
                        <stop offset="55%" stopColor="#E60000" />
                        <stop offset="100%" stopColor="#10B981" />
                    </linearGradient>
                </defs>

                {gridRanks.map(r => (
                    <g key={r}>
                        <line
                            x1={pad.l}
                            x2={W - pad.r}
                            y1={y(r)}
                            y2={y(r)}
                            stroke="rgba(255,255,255,0.1)"
                            strokeDasharray="3 5"
                        />
                        <text
                            x={pad.l - 7}
                            y={y(r) + 3}
                            textAnchor="end"
                            fontSize="9.5"
                            fill="rgba(255,255,255,0.55)"
                            fontWeight="700"
                            className="font-f1-mono"
                        >
                            P{r}
                        </text>
                    </g>
                ))}

                {/* Active vertical scrub line */}
                <line
                    x1={selected.x}
                    x2={selected.x}
                    y1={pad.t}
                    y2={H - pad.b}
                    stroke="rgba(255,255,255,0.28)"
                    strokeDasharray="2 3"
                />

                <motion.path
                    d={areaD}
                    fill="url(#telemetryAreaGrad)"
                    initial={{ opacity: reduced ? 1 : 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7, duration: 0.7 }}
                />

                <motion.path
                    d={smoothD}
                    fill="none"
                    stroke="url(#telemetryLineGrad)"
                    strokeWidth="3"
                    strokeLinecap="round"
                    initial={{ pathLength: reduced ? 1 : 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.5, ease: EASE_EXPO, delay: 0.2 }}
                />

                {/* Interactive round hit targets */}
                {pts.map((pt, i) => {
                    const isSelected = i === activeIdx;
                    return (
                        <g
                            key={pt.h.round}
                            className="cursor-pointer"
                            onClick={e => {
                                e.stopPropagation();
                                setActiveIdx(i);
                            }}
                            onMouseEnter={() => setActiveIdx(i)}
                        >
                            <circle cx={pt.x} cy={pt.y} r="12" fill="transparent" />
                            {isSelected && (
                                <motion.circle
                                    cx={pt.x}
                                    cy={pt.y}
                                    r="9"
                                    fill="rgba(230, 0, 0, 0.28)"
                                    initial={{ scale: 0.5 }}
                                    animate={{ scale: 1 }}
                                    transition={{ duration: 0.2 }}
                                />
                            )}
                            <circle
                                cx={pt.x}
                                cy={pt.y}
                                r={isSelected ? 4.8 : 2.2}
                                fill={isSelected ? "#FFFFFF" : "rgba(255,255,255,0.55)"}
                                stroke={isSelected ? "#E60000" : "none"}
                                strokeWidth={isSelected ? 2.5 : 0}
                            />
                        </g>
                    );
                })}

                <text x={pad.l} y={H - 5} fontSize="9" fill="rgba(255,255,255,0.55)" fontWeight="700" className="font-f1-mono">
                    R{history[0].round} · {history[0].label.slice(0, 10)}
                </text>
                <text
                    x={W - pad.r}
                    y={H - 5}
                    fontSize="9"
                    fill="rgba(255,255,255,0.55)"
                    fontWeight="700"
                    textAnchor="end"
                    className="font-f1-mono"
                >
                    R{history[history.length - 1].round} · {history[history.length - 1].label.slice(0, 10)}
                </text>
            </svg>
        </div>
    );
}
