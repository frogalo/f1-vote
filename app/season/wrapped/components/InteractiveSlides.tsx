"use client";

import { useCallback, useState } from "react";
import {
    AnimatePresence,
    motion,
    useMotionValue,
    useReducedMotion,
    useSpring,
    useTransform,
} from "framer-motion";
import { clsx } from "clsx";
import {
    Check,
    ChevronRight,
    Download,
    Flag,
    RotateCcw,
    Share2,
    Sparkles,
    Trophy,
    X as XIcon,
} from "lucide-react";
import { toast } from "sonner";
import type { SWAward, SWPersonal, SWQuiz, SeasonWrappedData } from "@/lib/seasonWrapped";
import {
    AwardBadgeIcon,
    ConfettiBurst,
    DriverAvatar,
    EASE_EXPO,
    PersonaBadgeIcon,
    SPRING_SNAP,
    TONE_STYLES,
    riseItem,
    slideStagger,
} from "./MotionPrimitives";

/* ───────────────────────── 1. Interactive Quiz Slide ───────────────────────── */
export function QuizSlideContent({
    quiz,
    onAnswered,
    onContinue,
}: {
    quiz: SWQuiz;
    onAnswered?: () => void;
    onContinue: () => void;
}) {
    const [picked, setPicked] = useState<string | null>(null);
    const isCorrect = picked === quiz.correctId;
    const answered = picked !== null;

    const choose = (id: string) => {
        if (answered) return;
        setPicked(id);
        onAnswered?.();
    };

    const letters = ["A", "B", "C", "D"];

    return (
        <motion.div
            className="summary-scroll relative z-10 mx-auto flex h-full w-full max-w-md flex-col justify-center overflow-y-auto px-6 pb-20 pt-16"
            variants={slideStagger}
            initial="hidden"
            animate="visible"
            data-interactive
        >
            {answered && isCorrect && <ConfettiBurst />}

            <motion.div
                variants={riseItem}
                className="font-f1-mono mb-3 inline-flex w-fit items-center gap-2 rounded-full border border-lime-400/35 bg-lime-400/12 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-lime-300"
            >
                <Sparkles className="h-3.5 w-3.5" />
                Quiz z padoku
            </motion.div>

            <motion.h2
                variants={riseItem}
                className="font-f1-display text-[42px] font-black uppercase leading-[0.94] tracking-[-0.02em] text-white"
            >
                {quiz.question}
            </motion.h2>

            <motion.p variants={riseItem} className="mt-2.5 text-sm text-purple-100/75">
                {quiz.subtitle}
            </motion.p>

            <div className="mt-6 space-y-2.5">
                {quiz.options.map((opt, idx) => {
                    const isThisCorrect = opt.id === quiz.correctId;
                    const isThisPicked = picked === opt.id;
                    const wrongPick = answered && isThisPicked && !isThisCorrect;
                    const showRight = answered && isThisCorrect;

                    return (
                        <motion.button
                            key={opt.id}
                            type="button"
                            variants={riseItem}
                            onClick={e => {
                                e.stopPropagation();
                                choose(opt.id);
                            }}
                            disabled={answered}
                            animate={
                                wrongPick
                                    ? { x: [0, -8, 8, -5, 5, 0] }
                                    : showRight
                                      ? { scale: [1, 1.025, 1] }
                                      : undefined
                            }
                            transition={{ duration: 0.4 }}
                            className={clsx(
                                "group relative flex w-full items-center gap-3.5 overflow-hidden rounded-2xl border px-4 py-3.5 text-left transition-colors",
                                !answered &&
                                    "border-white/15 bg-white/[0.06] hover:border-lime-300/60 hover:bg-white/[0.11] active:scale-[0.985]",
                                showRight && "border-emerald-400 bg-emerald-500/22",
                                wrongPick && "border-red-400/80 bg-red-500/20",
                                answered && !showRight && !wrongPick && "border-white/8 bg-white/[0.03] opacity-45",
                            )}
                        >
                            <span
                                className={clsx(
                                    "font-f1-mono flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-extrabold",
                                    showRight
                                        ? "bg-emerald-400 text-black"
                                        : wrongPick
                                          ? "bg-red-500 text-white"
                                          : "bg-white/12 text-white group-hover:bg-lime-300 group-hover:text-black",
                                )}
                            >
                                {showRight ? (
                                    <Check className="h-4 w-4" strokeWidth={3} />
                                ) : wrongPick ? (
                                    <XIcon className="h-4 w-4" strokeWidth={3} />
                                ) : (
                                    letters[idx]
                                )}
                            </span>
                            <div className="min-w-0 flex-1">
                                <div className="truncate text-base font-bold text-white">{opt.label}</div>
                                {opt.meta && (
                                    <div className="font-f1-mono text-[11px] text-white/60">{opt.meta}</div>
                                )}
                            </div>
                        </motion.button>
                    );
                })}
            </div>

            <AnimatePresence mode="wait">
                {answered ? (
                    <motion.div
                        key="result"
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.4, ease: EASE_EXPO }}
                        className={clsx(
                            "mt-5 rounded-2xl border p-4",
                            isCorrect
                                ? "border-emerald-400/40 bg-emerald-500/15"
                                : "border-purple-300/30 bg-white/[0.07]",
                        )}
                    >
                        <div
                            className={clsx(
                                "font-f1-mono text-xs font-extrabold uppercase tracking-[0.18em]",
                                isCorrect ? "text-emerald-300" : "text-amber-300",
                            )}
                        >
                            {isCorrect ? "Bez pudła · Sektor fioletowy" : "Prawie! Telemetria nie kłamie"}
                        </div>
                        <p className="mt-1 text-sm font-medium text-white">{quiz.reveal}</p>
                        <button
                            type="button"
                            onClick={e => {
                                e.stopPropagation();
                                onContinue();
                            }}
                            className="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-black uppercase tracking-wider text-black transition hover:bg-white/90 active:scale-95"
                        >
                            Jedziemy dalej <ChevronRight className="h-4 w-4" />
                        </button>
                    </motion.div>
                ) : (
                    <motion.div
                        key="skip"
                        variants={riseItem}
                        className="mt-5 flex items-center justify-between text-xs text-purple-200/60"
                    >
                        <span>Wybierz odpowiedź, aby odblokować wynik</span>
                        <button
                            type="button"
                            onClick={e => {
                                e.stopPropagation();
                                onContinue();
                            }}
                            className="font-bold text-white/75 underline underline-offset-4 hover:text-white"
                        >
                            Pomiń
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}

/* ───────────────────────── 2. 3D Holographic Paddock License (Persona) ───────────────────────── */
export function PersonaPassCard({
    me,
    viewerName,
    year,
}: {
    me: SWPersonal;
    viewerName: string | null;
    year: number;
}) {
    const reduced = useReducedMotion();
    const mx = useMotionValue(0);
    const my = useMotionValue(0);
    const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 200, damping: 24 });
    const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 200, damping: 24 });

    const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (reduced) return;
        const rect = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - rect.left) / rect.width - 0.5);
        my.set((e.clientY - rect.top) / rect.height - 0.5);
    };
    const handleLeave = () => {
        mx.set(0);
        my.set(0);
    };

    const dnaRows = [
        { label: "Precyzja", value: me.dna.precision, color: "#10B981" },
        { label: "Konsekwencja", value: me.dna.consistency, color: "#00C8FF" },
        { label: "Odwaga", value: me.dna.boldness, color: "#EC4899" },
        { label: "Finisz", value: me.dna.clutch, color: "#FFB800" },
    ];

    return (
        <div className="w-full" style={{ perspective: 1000 }} data-interactive>
            <motion.div
                onMouseMove={handleMove}
                onMouseLeave={handleLeave}
                style={reduced ? undefined : { rotateX, rotateY, transformStyle: "preserve-3d" }}
                initial={{ opacity: 0, scale: 0.9, y: 24 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.65, ease: EASE_EXPO }}
                className="relative overflow-hidden rounded-2xl border border-pink-400/35 bg-gradient-to-br from-[#23091B] via-[#120D1A] to-[#1A0826] p-5 shadow-[0_24px_60px_rgba(0,0,0,0.6)]"
            >
                {/* Foil sheen sweep */}
                {!reduced && (
                    <div
                        className="animate-foil-sheen pointer-events-none absolute inset-y-0 left-0 w-24 opacity-25"
                        style={{
                            background:
                                "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.65) 50%, transparent 100%)",
                        }}
                    />
                )}

                {/* License header */}
                <div className="relative flex items-center justify-between border-b border-white/10 pb-3">
                    <div className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-pink-400" />
                        <span className="font-f1-mono text-[10px] font-bold uppercase tracking-[0.22em] text-pink-200">
                            Licencja Padoku · {year}
                        </span>
                    </div>
                    <span className="font-f1-mono text-[10px] font-bold text-white/55 tabular-nums">
                        P{me.rank} / {me.totalMembers}
                    </span>
                </div>

                {/* Archetype Hero */}
                <div className="relative mt-4 flex items-center gap-4">
                    <motion.div
                        initial={{ scale: 0.5, rotate: -14 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ delay: 0.2, ...SPRING_SNAP }}
                        className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-pink-400/40 bg-gradient-to-br from-pink-500/30 to-purple-600/25 text-pink-200 shadow-[0_10px_28px_rgba(236,72,153,0.28)]"
                    >
                        <PersonaBadgeIcon title={me.persona.title} className="h-8 w-8" />
                    </motion.div>
                    <div className="min-w-0">
                        {viewerName && (
                            <div className="font-f1-mono text-[11px] font-bold uppercase tracking-wider text-pink-200/70">
                                {viewerName}
                            </div>
                        )}
                        <h2 className="font-f1-display text-[38px] font-black uppercase leading-[0.92] tracking-[-0.015em] text-white">
                            {me.persona.title}
                        </h2>
                    </div>
                </div>

                <p className="relative mt-3.5 text-sm leading-relaxed text-pink-50/85">
                    {me.persona.description}
                </p>

                {/* Telemetry DNA Bars */}
                <div className="relative mt-5 space-y-2.5 border-t border-white/10 pt-4">
                    {dnaRows.map((row, idx) => (
                        <div key={row.label} className="flex items-center gap-3">
                            <span className="font-f1-mono w-24 shrink-0 text-[10px] font-bold uppercase tracking-wider text-white/75">
                                {row.label}
                            </span>
                            <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/10">
                                <motion.div
                                    className="h-full rounded-full"
                                    style={{ backgroundColor: row.color }}
                                    initial={{ width: reduced ? `${row.value}%` : 0 }}
                                    animate={{ width: `${row.value}%` }}
                                    transition={{ duration: 0.9, delay: 0.35 + idx * 0.1, ease: EASE_EXPO }}
                                />
                            </div>
                            <span className="font-f1-mono w-8 text-right text-[11px] font-extrabold text-white tabular-nums">
                                {row.value}
                            </span>
                        </div>
                    ))}
                </div>

                {/* Quick stat pills */}
                <div className="relative mt-4 flex flex-wrap gap-1.5">
                    <span className="font-f1-mono rounded-lg bg-white/8 px-2.5 py-1 text-[10px] font-bold text-white/85">
                        ±{me.avgDeviation} poz. śr.
                    </span>
                    {me.bonusP1Count > 0 && (
                        <span className="font-f1-mono rounded-lg bg-white/8 px-2.5 py-1 text-[10px] font-bold text-white/85">
                            {me.bonusP1Count}× zwycięzca P1
                        </span>
                    )}
                    {me.sprintPoints > 0 && (
                        <span className="font-f1-mono rounded-lg bg-white/8 px-2.5 py-1 text-[10px] font-bold text-white/85">
                            {me.sprintPoints} pkt sprinty
                        </span>
                    )}
                </div>
            </motion.div>
        </div>
    );
}

/* ───────────────────────── 3. Collectible Trophy Deck (My Awards) ───────────────────────── */
export function AwardsDeckShowcase({
    awards,
    members,
    viewerId,
}: {
    awards: SWAward[];
    members: Map<string, { name: string; avatar: string }>;
    viewerId: string | null;
}) {
    const [active, setActive] = useState(0);
    const current = awards[active] ?? awards[0];
    const tone = TONE_STYLES[current.tone];

    return (
        <div className="w-full" data-interactive>
            <div className="relative min-h-[250px]">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={current.id}
                        initial={{ opacity: 0, y: 24, rotate: -2, scale: 0.94 }}
                        animate={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -20, rotate: 2, scale: 0.94 }}
                        transition={{ duration: 0.36, ease: EASE_EXPO }}
                        className={clsx(
                            "relative overflow-hidden rounded-2xl border p-5 shadow-[0_20px_50px_rgba(0,0,0,0.45)]",
                            tone.bg,
                            tone.border,
                        )}
                    >
                        <div
                            className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full blur-3xl"
                            style={{ backgroundColor: tone.accent, opacity: 0.28 }}
                        />
                        <div className="relative flex items-start justify-between gap-3">
                            <div
                                className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-black/40"
                                style={{ color: tone.accent }}
                            >
                                <AwardBadgeIcon awardId={current.id} className="h-7 w-7" />
                            </div>
                            <span className="font-f1-mono rounded-full border border-white/15 bg-black/35 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white/80 tabular-nums">
                                Statuetka {active + 1} / {awards.length}
                            </span>
                        </div>

                        <h3
                            className={clsx(
                                "font-f1-display relative mt-4 text-4xl font-black uppercase leading-[0.94] tracking-[-0.015em]",
                                tone.text,
                            )}
                        >
                            {current.title}
                        </h3>
                        <div className="font-f1-mono relative mt-1.5 text-sm font-extrabold text-white">
                            {current.value}
                        </div>
                        <p className="relative mt-2.5 text-sm leading-relaxed text-white/80">
                            {current.description}
                        </p>

                        <div className="relative mt-4 flex flex-wrap items-center gap-1.5">
                            {current.winners.map(id => {
                                const m = members.get(id);
                                if (!m) return null;
                                const isMe = id === viewerId;
                                return (
                                    <span
                                        key={id}
                                        className={clsx(
                                            "inline-flex items-center gap-1.5 rounded-full py-0.5 pl-0.5 pr-2.5 text-xs font-bold",
                                            isMe ? "bg-white text-black" : "bg-black/45 text-white",
                                        )}
                                    >
                                        <DriverAvatar src={m.avatar} name={m.name} size={20} />
                                        {m.name}
                                    </span>
                                );
                            })}
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>

            {awards.length > 1 && (
                <div className="mt-4 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-1.5">
                        {awards.map((a, idx) => (
                            <button
                                key={a.id}
                                type="button"
                                onClick={e => {
                                    e.stopPropagation();
                                    setActive(idx);
                                }}
                                aria-label={`Pokaż wyróżnienie ${a.title}`}
                                className={clsx(
                                    "h-2 rounded-full transition-all",
                                    idx === active ? "w-7 bg-amber-300" : "w-2 bg-white/25 hover:bg-white/45",
                                )}
                            />
                        ))}
                    </div>
                    <button
                        type="button"
                        onClick={e => {
                            e.stopPropagation();
                            setActive(i => (i + 1) % awards.length);
                        }}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-white/20 active:scale-95"
                    >
                        Następna statuetka <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                </div>
            )}
        </div>
    );
}

/* ───────────────────────── 4. Grand Finale Share Card (4 Themes + 1080x1920 PNG Export) ───────────────────────── */
type ShareThemeKey = "scuderia" | "qualifying" | "champion" | "singapore";

const SHARE_THEMES: Record<
    ShareThemeKey,
    {
        name: string;
        swatch: string;
        bgTop: string;
        bgMid: string;
        bgBot: string;
        accent: string;
        accentSoft: string;
        textSub: string;
    }
> = {
    scuderia: {
        name: "Scuderia",
        swatch: "#E60000",
        bgTop: "#2A0306",
        bgMid: "#0E0B0C",
        bgBot: "#1B0509",
        accent: "#E60000",
        accentSoft: "rgba(230,0,0,0.22)",
        textSub: "#FCA5A5",
    },
    qualifying: {
        name: "Kwalifikacje",
        swatch: "#A855F7",
        bgTop: "#230738",
        bgMid: "#0B0812",
        bgBot: "#151F0B",
        accent: "#C084FC",
        accentSoft: "rgba(192,132,252,0.22)",
        textSub: "#E9D5FF",
    },
    champion: {
        name: "Mistrz",
        swatch: "#FFB800",
        bgTop: "#2C1B02",
        bgMid: "#0E0C08",
        bgBot: "#1F1003",
        accent: "#FFB800",
        accentSoft: "rgba(255,184,0,0.22)",
        textSub: "#FDE68A",
    },
    singapore: {
        name: "Nocny Tor",
        swatch: "#00C8FF",
        bgTop: "#031D29",
        bgMid: "#070D14",
        bgBot: "#042118",
        accent: "#00D4FF",
        accentSoft: "rgba(0,212,255,0.22)",
        textSub: "#A5F3FC",
    },
};

function drawRoundedRect(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    w: number,
    h: number,
    r: number,
) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
}

async function generateShareCardBlob(
    data: SeasonWrappedData,
    viewerName: string | null,
    topAward: SWAward | undefined,
    themeKey: ShareThemeKey,
): Promise<Blob | null> {
    const W = 1080;
    const H = 1920;
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    const t = SHARE_THEMES[themeKey];
    const me = data.me;

    // Background gradient
    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, t.bgTop);
    bg.addColorStop(0.52, t.bgMid);
    bg.addColorStop(1, t.bgBot);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Top radial glow
    const glow = ctx.createRadialGradient(W * 0.5, H * 0.14, 40, W * 0.5, H * 0.14, 620);
    glow.addColorStop(0, t.accentSoft);
    glow.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, H);

    // Diagonal decorative racing stripe
    ctx.save();
    ctx.strokeStyle = t.accent;
    ctx.globalAlpha = 0.2;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(0, 310);
    ctx.lineTo(W, 190);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, H - 220);
    ctx.lineTo(W, H - 320);
    ctx.stroke();
    ctx.restore();

    // Header pill
    ctx.fillStyle = t.accent;
    drawRoundedRect(ctx, 84, 108, 18, 56, 6);
    ctx.fill();

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "900 44px system-ui, -apple-system, sans-serif";
    ctx.fillText(`F1 TYPY · SEZON ${data.year}`, 124, 152);

    ctx.fillStyle = t.textSub;
    ctx.font = "700 28px system-ui, -apple-system, sans-serif";
    ctx.fillText("PODSUMOWANIE SEZONU", 124, 194);

    if (me) {
        // Player Name
        ctx.fillStyle = "#FFFFFF";
        ctx.font = "900 84px system-ui, -apple-system, sans-serif";
        ctx.fillText((viewerName || "Gracz").toUpperCase().slice(0, 18), 84, 340);

        // Big Rank + Points Hero Block
        ctx.fillStyle = "rgba(255,255,255,0.06)";
        ctx.strokeStyle = "rgba(255,255,255,0.16)";
        ctx.lineWidth = 2;
        drawRoundedRect(ctx, 84, 410, W - 168, 360, 36);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = t.textSub;
        ctx.font = "700 28px system-ui, -apple-system, sans-serif";
        ctx.fillText("POZYCJA KOŃCOWA", 136, 488);
        ctx.fillText("PUNKTY", 560, 488);

        ctx.fillStyle = t.accent;
        ctx.font = "900 176px system-ui, -apple-system, sans-serif";
        ctx.fillText(`P${me.rank}`, 130, 668);

        ctx.fillStyle = "#FFFFFF";
        ctx.font = "900 156px system-ui, -apple-system, sans-serif";
        ctx.fillText(String(me.points), 556, 662);

        ctx.fillStyle = "rgba(255,255,255,0.6)";
        ctx.font = "700 28px system-ui, -apple-system, sans-serif";
        ctx.fillText(`z ${me.totalMembers} graczy · lepiej niż ${me.beatPercent}%`, 136, 728);

        // 3 Mini Stats Row
        const stats = [
            { label: "IDEALNE", val: String(me.perfects) },
            { label: "ŚR. / RUNDA", val: String(me.avgPerRound) },
            { label: "WYGRANE RUNDY", val: String(me.roundWins) },
        ];
        stats.forEach((s, idx) => {
            const bx = 84 + idx * 314;
            ctx.fillStyle = "rgba(255,255,255,0.05)";
            drawRoundedRect(ctx, bx, 812, 286, 182, 26);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = "rgba(255,255,255,0.6)";
            ctx.font = "700 22px system-ui, -apple-system, sans-serif";
            ctx.fillText(s.label, bx + 28, 868);

            ctx.fillStyle = "#FFFFFF";
            ctx.font = "900 72px system-ui, -apple-system, sans-serif";
            ctx.fillText(s.val, bx + 28, 956);
        });

        // Persona Block
        ctx.fillStyle = t.accentSoft;
        ctx.strokeStyle = t.accent;
        ctx.lineWidth = 2.5;
        drawRoundedRect(ctx, 84, 1044, W - 168, 250, 32);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = t.textSub;
        ctx.font = "700 26px system-ui, -apple-system, sans-serif";
        ctx.fillText("TWÓJ STYL JAZDY", 132, 1112);

        ctx.fillStyle = "#FFFFFF";
        ctx.font = "900 66px system-ui, -apple-system, sans-serif";
        ctx.fillText(me.persona.title.toUpperCase(), 132, 1196);

        ctx.fillStyle = "rgba(255,255,255,0.82)";
        ctx.font = "500 28px system-ui, -apple-system, sans-serif";
        ctx.fillText(me.persona.description.slice(0, 56), 132, 1252);

        // Top Award Block
        if (topAward) {
            ctx.fillStyle = "rgba(255,255,255,0.06)";
            ctx.strokeStyle = "rgba(255,255,255,0.16)";
            ctx.lineWidth = 2;
            drawRoundedRect(ctx, 84, 1336, W - 168, 224, 32);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = t.textSub;
            ctx.font = "700 26px system-ui, -apple-system, sans-serif";
            ctx.fillText("GŁÓWNE WYRÓŻNIENIE", 132, 1404);

            ctx.fillStyle = "#FFFFFF";
            ctx.font = "900 54px system-ui, -apple-system, sans-serif";
            ctx.fillText(topAward.title.toUpperCase(), 132, 1476);

            ctx.fillStyle = "rgba(255,255,255,0.75)";
            ctx.font = "700 30px system-ui, -apple-system, sans-serif";
            ctx.fillText(topAward.value, 132, 1528);
        }
    } else {
        // Group summary card for admin / spectator
        const winner = data.standings[0];
        ctx.fillStyle = "#FFFFFF";
        ctx.font = "900 84px system-ui, -apple-system, sans-serif";
        ctx.fillText("KLASYFIKACJA GRUPY", 84, 360);

        if (winner) {
            ctx.fillStyle = t.textSub;
            ctx.font = "700 30px system-ui, -apple-system, sans-serif";
            ctx.fillText("MISTRZ SEZONU", 84, 460);
            ctx.fillStyle = t.accent;
            ctx.font = "900 112px system-ui, -apple-system, sans-serif";
            ctx.fillText(winner.name.toUpperCase().slice(0, 14), 84, 580);
            ctx.fillStyle = "#FFFFFF";
            ctx.font = "800 54px system-ui, -apple-system, sans-serif";
            ctx.fillText(`${winner.points} PKT`, 84, 660);
        }
    }

    // Footer watermark
    ctx.fillStyle = "rgba(255,255,255,0.5)";
    ctx.font = "700 28px system-ui, -apple-system, sans-serif";
    ctx.fillText("f1.jakub-urbanski.me", 84, H - 110);
    ctx.fillStyle = t.accent;
    ctx.font = "900 28px system-ui, -apple-system, sans-serif";
    ctx.textAlign = "right";
    ctx.fillText(`DO ZOBACZENIA W ${data.year + 1}`, W - 84, H - 110);

    return new Promise(resolve => canvas.toBlob(blob => resolve(blob), "image/png", 1));
}

export function ShareCardFinale({
    data,
    viewerName,
    myAwards,
    onReplay,
}: {
    data: SeasonWrappedData;
    viewerName: string | null;
    myAwards: SWAward[];
    onReplay: () => void;
}) {
    const [themeKey, setThemeKey] = useState<ShareThemeKey>("scuderia");
    const [exporting, setExporting] = useState(false);
    const theme = SHARE_THEMES[themeKey];
    const me = data.me;
    const topAward = myAwards[0];
    const leader = data.standings[0];

    const handleDownload = useCallback(async () => {
        setExporting(true);
        try {
            const blob = await generateShareCardBlob(data, viewerName, topAward, themeKey);
            if (!blob) throw new Error("Canvas failed");
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = `f1-typy-sezon-${data.year}.png`;
            a.click();
            URL.revokeObjectURL(url);
            toast.success("Karta sezonu pobrana jako PNG");
        } catch {
            toast.error("Nie udało się wygenerować grafiki");
        } finally {
            setExporting(false);
        }
    }, [data, viewerName, topAward, themeKey]);

    const handleShare = useCallback(async () => {
        setExporting(true);
        try {
            const blob = await generateShareCardBlob(data, viewerName, topAward, themeKey);
            if (!blob) throw new Error("Canvas failed");
            const file = new File([blob], `f1-typy-sezon-${data.year}.png`, { type: "image/png" });
            if (typeof navigator !== "undefined" && navigator.canShare?.({ files: [file] })) {
                await navigator.share({
                    title: `Podsumowanie Sezonu ${data.year} · F1 Typy`,
                    text: me
                        ? `Zakończyłem sezon F1 Typy ${data.year} na P${me.rank} z wynikiem ${me.points} pkt (${me.persona.title})!`
                        : `Podsumowanie sezonu F1 Typy ${data.year}`,
                    files: [file],
                });
            } else {
                const url = URL.createObjectURL(blob);
                const a = document.createElement("a");
                a.href = url;
                a.download = `f1-typy-sezon-${data.year}.png`;
                a.click();
                URL.revokeObjectURL(url);
                toast.success("Zapisano kartę PNG — możesz ją wrzucić na relację");
            }
        } catch (err) {
            if ((err as Error)?.name !== "AbortError") {
                toast.error("Nie udało się udostępnić karty");
            }
        } finally {
            setExporting(false);
        }
    }, [data, viewerName, topAward, themeKey, me]);

    return (
        <motion.div
            className="summary-scroll relative z-10 mx-auto flex h-full w-full max-w-md flex-col justify-center overflow-y-auto px-5 pb-20 pt-14"
            variants={slideStagger}
            initial="hidden"
            animate="visible"
            data-interactive
        >
            {/* Selectable 9:16 Shareable Card Preview */}
            <motion.div
                variants={riseItem}
                className="relative w-full overflow-hidden rounded-2xl border border-white/18 p-5 shadow-[0_24px_60px_rgba(0,0,0,0.6)] transition-colors duration-300"
                style={{
                    background: `linear-gradient(155deg, ${theme.bgTop} 0%, ${theme.bgMid} 52%, ${theme.bgBot} 100%)`,
                }}
            >
                {/* Accent glow */}
                <div
                    className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full blur-3xl transition-colors duration-300"
                    style={{ backgroundColor: theme.accent, opacity: 0.34 }}
                />

                {/* Card Header */}
                <div className="relative flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <span
                            className="h-4 w-1.5 rounded-full transition-colors"
                            style={{ backgroundColor: theme.accent }}
                        />
                        <span className="font-f1-mono text-[10px] font-extrabold uppercase tracking-[0.22em] text-white/90">
                            F1 Typy · Sezon {data.year}
                        </span>
                    </div>
                    <Flag className="h-4 w-4 text-white/60" />
                </div>

                {me ? (
                    <div className="relative mt-4">
                        <div className="font-f1-display text-3xl font-black uppercase leading-none tracking-tight text-white">
                            {viewerName}
                        </div>

                        <div className="mt-4 grid grid-cols-3 gap-2 rounded-xl border border-white/10 bg-black/35 p-3">
                            <div>
                                <div className="font-f1-mono text-[9px] font-bold uppercase tracking-wider text-white/55">
                                    Pozycja
                                </div>
                                <div
                                    className="font-f1-display mt-0.5 text-4xl font-black leading-none tabular-nums"
                                    style={{ color: theme.accent }}
                                >
                                    P{me.rank}
                                </div>
                            </div>
                            <div>
                                <div className="font-f1-mono text-[9px] font-bold uppercase tracking-wider text-white/55">
                                    Punkty
                                </div>
                                <div className="font-f1-display mt-0.5 text-4xl font-black leading-none text-white tabular-nums">
                                    {me.points}
                                </div>
                            </div>
                            <div>
                                <div className="font-f1-mono text-[9px] font-bold uppercase tracking-wider text-white/55">
                                    Idealne
                                </div>
                                <div className="font-f1-display mt-0.5 text-4xl font-black leading-none text-white tabular-nums">
                                    {me.perfects}
                                </div>
                            </div>
                        </div>

                        <div className="mt-3 space-y-2">
                            <div
                                className="flex items-center gap-2.5 rounded-xl border px-3 py-2"
                                style={{
                                    backgroundColor: theme.accentSoft,
                                    borderColor: `${theme.accent}55`,
                                }}
                            >
                                <PersonaBadgeIcon title={me.persona.title} className="h-4 w-4 shrink-0 text-white" />
                                <span className="truncate text-xs font-extrabold uppercase tracking-wide text-white">
                                    {me.persona.title}
                                </span>
                                <span className="font-f1-mono ml-auto text-[10px] font-bold text-white/75 tabular-nums">
                                    Top {Math.max(1, 100 - me.beatPercent)}%
                                </span>
                            </div>

                            {topAward && (
                                <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-black/35 px-3 py-2">
                                    <AwardBadgeIcon
                                        awardId={topAward.id}
                                        className="h-4 w-4 shrink-0 text-amber-300"
                                    />
                                    <span className="truncate text-xs font-bold text-white">
                                        {topAward.title}
                                    </span>
                                    {myAwards.length > 1 && (
                                        <span className="font-f1-mono ml-auto text-[10px] font-bold text-white/60">
                                            +{myAwards.length - 1}
                                        </span>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                ) : (
                    <div className="relative mt-4">
                        <div className="font-f1-display text-3xl font-black uppercase text-white">
                            Podsumowanie Grupy
                        </div>
                        {leader && (
                            <div className="mt-3 flex items-center gap-3 rounded-xl border border-white/10 bg-black/35 p-3">
                                <Trophy className="h-7 w-7 text-amber-400" />
                                <div>
                                    <div className="font-f1-mono text-[10px] uppercase tracking-wider text-white/60">
                                        Mistrz sezonu
                                    </div>
                                    <div className="font-f1-display text-2xl font-black uppercase text-white">
                                        {leader.name} · {leader.points} pkt
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                )}

                <div className="relative mt-4 flex items-center justify-between border-t border-white/10 pt-2.5">
                    <span className="font-f1-mono text-[10px] font-bold text-white/50">
                        f1.jakub-urbanski.me
                    </span>
                    <span
                        className="font-f1-mono text-[10px] font-extrabold uppercase tracking-wider"
                        style={{ color: theme.textSub }}
                    >
                        Do zobaczenia w {data.year + 1}
                    </span>
                </div>
            </motion.div>

            {/* Theme Colorway Switcher (Spotify-style) */}
            <motion.div
                variants={riseItem}
                className="mt-3.5 flex flex-wrap items-center justify-center gap-1.5"
            >
                {(Object.keys(SHARE_THEMES) as ShareThemeKey[]).map(key => {
                    const item = SHARE_THEMES[key];
                    const selected = key === themeKey;
                    return (
                        <button
                            key={key}
                            type="button"
                            onClick={e => {
                                e.stopPropagation();
                                setThemeKey(key);
                            }}
                            className={clsx(
                                "flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-bold transition",
                                selected
                                    ? "border-white bg-white/15 text-white"
                                    : "border-white/12 bg-white/[0.04] text-white/65 hover:text-white",
                            )}
                        >
                            <span
                                className="h-2.5 w-2.5 rounded-full"
                                style={{ backgroundColor: item.swatch }}
                            />
                            {item.name}
                        </button>
                    );
                })}
            </motion.div>

            {/* Export & Replay CTA Row */}
            <motion.div variants={riseItem} className="mt-4 grid grid-cols-2 gap-2.5">
                <button
                    type="button"
                    disabled={exporting}
                    onClick={e => {
                        e.stopPropagation();
                        handleDownload();
                    }}
                    className="flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-xs font-black uppercase tracking-wider text-black transition hover:bg-white/90 active:scale-[0.98] disabled:opacity-50"
                >
                    <Download className="h-4 w-4" />
                    Pobierz PNG
                </button>
                <button
                    type="button"
                    disabled={exporting}
                    onClick={e => {
                        e.stopPropagation();
                        handleShare();
                    }}
                    className="flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-xs font-black uppercase tracking-wider text-white transition hover:bg-white/20 active:scale-[0.98] disabled:opacity-50"
                >
                    <Share2 className="h-4 w-4" />
                    Udostępnij
                </button>
            </motion.div>

            <motion.div variants={riseItem} className="mt-3 flex items-center justify-between px-1">
                <span className="text-xs text-white/65">
                    Światła zgasną znowu w marcu {data.year + 1}.
                </span>
                <button
                    type="button"
                    onClick={e => {
                        e.stopPropagation();
                        onReplay();
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#FF4D4D] hover:text-white"
                >
                    <RotateCcw className="h-3.5 w-3.5" /> Od nowa
                </button>
            </motion.div>
        </motion.div>
    );
}
