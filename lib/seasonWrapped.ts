/**
 * Season Wrapped — pure statistics engine.
 *
 * Takes raw rows from the DB (already fetched) and produces everything the
 * season summary needs: group stats, final standings with rank history,
 * personal stats for the viewer and a set of awards in which EVERY member
 * of the group is featured at least once.
 *
 * Kept free of Prisma / Next imports so it can be unit-tested with fake data.
 */

// ───────────────────────── Input types ─────────────────────────

export type SWDriver = { slug: string; name: string; teamName: string; color?: string | null };

export type SWRace = {
    round: number;
    name: string;
    location: string;
    completed: boolean;
    results: string[];
    hasSprint: boolean;
    sprintCompleted: boolean;
    sprintResults: string[];
    actualDotd: string | null;
    actualFastestLap: string | null;
    actualStartCollision: boolean | null;
};

export type SWPrediction = {
    driverId: string;
    predictedPos: number;
    actualPos: number | null;
    points: number;
};

export type SWScore = {
    userId: string;
    raceRound: number;
    isSprint: boolean;
    totalPoints: number;
    perfectPredictions: number;
    details: {
        predictions?: SWPrediction[];
        bonusP1?: number;
        bonusPodium?: number;
        extraTotal?: number;
        extraDotd?: number;
        extraFastestLap?: number;
        fromSeason?: boolean;
    } | null;
};

export type SWUser = {
    id: string;
    name: string;
    avatar: string;
    favoriteDriverId: string | null;
    teamName: string | null;
    fastestLapDriverId: string | null;
    mostDotdDriverId: string | null;
    firstRaceCollision: boolean | null;
};

export type SWSeasonVote = { userId: string; driverId: string; position: number };

export type SWInput = {
    year: number;
    viewerId: string | null;
    users: SWUser[];
    drivers: SWDriver[];
    races: SWRace[];
    scores: SWScore[];
    seasonVotes: SWSeasonVote[];
    /** userId -> number of rounds in which the user cast their own race votes */
    ownVoteRounds: Record<string, number>;
    /** total number of individual race vote rows cast by members */
    totalVotesCast: number;
};

// ───────────────────────── Output types ─────────────────────────

export type SWAwardRankEntry = {
    userId: string;
    rank: number;
    value: string;
    barPercent: number;
};

export type SWAward = {
    id: string;
    emoji: string;
    title: string;
    description: string;
    value: string;
    winners: string[]; // userIds
    top3?: SWAwardRankEntry[]; // present when a ranked Top 3 makes sense for the category
    tone: "gold" | "red" | "purple" | "blue" | "green" | "amber" | "pink" | "cyan" | "gray";
    personal?: boolean; // fallback award built around a single member
};

export type SWMember = { id: string; name: string; avatar: string };

export type SWStanding = {
    userId: string;
    name: string;
    avatar: string;
    points: number;
    perfects: number;
    rank: number;
    rankHistory: number[]; // rank after each completed round
    pointsHistory: number[]; // cumulative points after each completed round
    roundPointsHistory: number[]; // points earned in each completed round
};

export type SWRoundPoint = { round: number; label: string; points: number; cumulative: number; rank: number };

export type SWSeasonPredRow = {
    pos: number;
    driver: string;
    actualPos: number | null;
    diff: number | null; // actualPos - pos
    color: string | null;
};

export type SWSeasonPredStanding = {
    userId: string;
    name: string;
    avatar: string;
    rank: number;
    score: number;
    maxScore: number;
    exact: number;
    close: number;
    avgError: number;
    championCorrect: boolean;
    predictedChampion: string | null;
};

export type SWChampPredictionRow = {
    userId: string;
    predictedDriver: string;
    predictedDriverColor: string | null;
    actualFinishOfPick: number | null;
    champPredictedAt: number | null;
    offBy: number | null;
    correct: boolean;
};

export type SWQuiz = {
    id: string;
    tag: string;
    question: string;
    subtitle: string;
    options: { id: string; label: string; meta?: string }[];
    correctId: string;
    reveal: string;
};

export type SWPersonal = {
    points: number;
    rank: number;
    totalMembers: number;
    beatPercent: number; // % of members ranked below
    perfects: number;
    roundsPlayed: number;
    ownVoteRounds: number;
    fallbackRounds: number;
    avgPerRound: number;
    roundWins: number;
    bonusP1Count: number;
    podiumCount: number;
    extrasPoints: number;
    sprintPoints: number;
    avgDeviation: number;
    best: { label: string; points: number } | null;
    worst: { label: string; points: number } | null;
    favouriteP1Pick: { driver: string; count: number; total: number; actualWins: number; color: string | null } | null;
    bestDriver: { driver: string; points: number; color: string | null } | null;
    nemesisDriver: { driver: string; avgError: number; color: string | null } | null;
    history: SWRoundPoint[];
    bestRank: number;
    worstRank: number;
    momentum: {
        climb: number;
        leaderRounds: number;
        firstHalfAvg: number;
        secondHalfAvg: number;
    };
    dna: {
        precision: number;
        consistency: number;
        boldness: number;
        clutch: number;
    };
    seasonPrediction: {
        predictedChampion: string | null;
        championCorrect: boolean;
        exact: number;
        close: number; // within 2 positions (incl. exact)
        avgError: number;
        score: number;
        maxScore: number;
        rankInGroup: number;
        top: { pos: number; driver: string; actualPos: number | null; color: string | null }[];
        full: SWSeasonPredRow[];
    } | null;
    seasonExtras: { label: string; predicted: string; actual: string; correct: boolean }[];
    awardIds: string[];
    persona: { emoji: string; title: string; description: string };
};

export type SWGroup = {
    roundsCount: number;
    sprintsCount: number;
    membersCount: number;
    totalVotesCast: number;
    totalPoints: number;
    totalPerfects: number;
    avgPerRace: number;
    mostPickedWinner: { driver: string; count: number; percent: number; color: string | null } | null;
    topP1Picks: { driver: string; count: number; percent: number; color: string | null }[];
    actualStandings: { driver: string; team: string; points: number; wins: number; color: string | null }[];
    underrated: { driver: string; diff: number; color: string | null } | null;
    overrated: { driver: string; diff: number; color: string | null } | null;
    hardestRace: { label: string; avg: number } | null;
    easiestRace: { label: string; avg: number } | null;
    championPickedBy: number; // how many members predicted the actual champion
    championPredictions: SWChampPredictionRow[];
};

export type SeasonWrappedData = {
    year: number;
    viewerId: string | null;
    members: SWMember[];
    standings: SWStanding[];
    seasonPredictionStandings: SWSeasonPredStanding[];
    roundLabels: string[];
    roundMeta: { round: number; label: string }[];
    group: SWGroup;
    awards: SWAward[];
    me: SWPersonal | null;
    quiz: SWQuiz | null;
    quizzes: SWQuiz[];
};

// ───────────────────────── Helpers ─────────────────────────

const F1_POINTS = [25, 18, 15, 12, 10, 8, 6, 4, 2, 1];
const F1_SPRINT_POINTS = [8, 7, 6, 5, 4, 3, 2, 1];

const round1 = (n: number) => Math.round(n * 10) / 10;
const mean = (a: number[]) => (a.length ? a.reduce((s, x) => s + x, 0) / a.length : 0);
const stdDev = (a: number[]) => {
    if (a.length < 2) return 0;
    const m = mean(a);
    return Math.sqrt(mean(a.map(x => (x - m) ** 2)));
};
const lastName = (full: string) => full.split(" ").slice(-1)[0] || full;

function pl(n: number, one: string, few: string, many: string) {
    const abs = Math.abs(n);
    if (abs === 1) return one;
    const d = abs % 10;
    const dd = abs % 100;
    if (d >= 2 && d <= 4 && (dd < 12 || dd > 14)) return few;
    return many;
}
const pkt = (n: number) => `${n} ${pl(n, "pkt", "pkt", "pkt")}`;

/** Standard competition ranking ("1224") from a descending-sorted value getter */
function rankBy<T>(items: T[], value: (t: T) => number): Map<T, number> {
    const sorted = [...items].sort((a, b) => value(b) - value(a));
    const ranks = new Map<T, number>();
    sorted.forEach((it, i) => {
        if (i > 0 && value(it) === value(sorted[i - 1])) ranks.set(it, ranks.get(sorted[i - 1])!);
        else ranks.set(it, i + 1);
    });
    return ranks;
}

// ───────────────────────── Per-member metrics ─────────────────────────

type Metrics = {
    id: string;
    total: number;
    perfects: number;
    roundPoints: Map<number, number>; // round -> race + sprint points
    raceScores: { round: number; points: number }[]; // GP only
    sprintTotal: number;
    bonusP1Count: number;
    podiumCount: number;
    extrasTotal: number;
    fallbackCount: number;
    ownVoteRounds: number;
    deviations: number[];
    driverPoints: Map<string, number>;
    driverErr: Map<string, { sum: number; n: number }>;
    driverPredSum: Map<string, { sum: number; n: number }>;
    p1Picks: Map<string, number>;
    p1PickWins: Map<string, number>;
    p1Total: number;
    roundWins: number;
    lastPlaces: number;
    leaderRounds: number;
    rankHistory: number[];
    maxRace: { round: number; points: number } | null;
    minRace: { round: number; points: number } | null;
    std: number;
    firstN: number;
    lastN: number;
    climb: number; // rank at mid-season - final rank (positive = improved)
    contrarian: number;
    seasonPredScore: number;
    seasonExact: number;
    seasonClose: number;
    hasSeasonPrediction: boolean;
    championCorrect: boolean;
    favOptimism: number | null; // avg(actual - predicted) for favourite driver
};

export function computeSeasonWrapped(input: SWInput): SeasonWrappedData {
    const { users, drivers, races, scores, seasonVotes } = input;
    const driverMap = new Map(drivers.map(d => [d.slug, d]));
    const dName = (slug: string | null | undefined) => (slug ? driverMap.get(slug)?.name ?? slug : "—");
    const dColor = (slug: string | null | undefined) => (slug ? driverMap.get(slug)?.color ?? null : null);

    const completedRaces = races.filter(r => r.completed || r.sprintCompleted).sort((a, b) => a.round - b.round);
    const raceByRound = new Map(races.map(r => [r.round, r]));
    const roundOrder = completedRaces.map(r => r.round);
    const roundLabels = completedRaces.map(r => r.location || r.name);
    const labelOf = (round: number) => {
        const r = raceByRound.get(round);
        return r ? r.name.replace(" Grand Prix", "").replace("Grand Prix ", "") : `Runda ${round}`;
    };

    // Members = players with at least one score
    const scoredIds = new Set(scores.map(s => s.userId));
    const memberUsers = users.filter(u => scoredIds.has(u.id));
    const memberIds = new Set(memberUsers.map(u => u.id));
    const userById = new Map(memberUsers.map(u => [u.id, u]));
    const n = memberUsers.length;
    const memberScores = scores.filter(s => memberIds.has(s.userId));

    // ── Actual championship standings (computed from finishing orders) ──
    const champPts = new Map<string, number>();
    const champWins = new Map<string, number>();
    for (const r of completedRaces) {
        if (r.completed) {
            r.results.forEach((slug, i) => {
                champPts.set(slug, (champPts.get(slug) ?? 0) + (F1_POINTS[i] ?? 0));
                if (i === 0) champWins.set(slug, (champWins.get(slug) ?? 0) + 1);
            });
        }
        if (r.hasSprint && r.sprintCompleted) {
            r.sprintResults.forEach((slug, i) => {
                champPts.set(slug, (champPts.get(slug) ?? 0) + (F1_SPRINT_POINTS[i] ?? 0));
            });
        }
    }
    const actualOrder = [...champPts.entries()]
        .sort((a, b) => b[1] - a[1] || (champWins.get(b[0]) ?? 0) - (champWins.get(a[0]) ?? 0))
        .map(([slug]) => slug);
    const actualChampion = actualOrder[0] ?? null;

    // ── Group consensus per race (for contrarian metric) ──
    const consensus = new Map<string, { sum: number; n: number }>(); // `${round}|${driver}`
    for (const s of memberScores) {
        if (s.isSprint) continue;
        for (const p of s.details?.predictions ?? []) {
            const k = `${s.raceRound}|${p.driverId}`;
            const c = consensus.get(k) ?? { sum: 0, n: 0 };
            c.sum += p.predictedPos;
            c.n++;
            consensus.set(k, c);
        }
    }

    // ── Per-round points + rank history ──
    const roundPointsByUser = new Map<string, Map<number, number>>();
    for (const s of memberScores) {
        const m = roundPointsByUser.get(s.userId) ?? new Map<number, number>();
        m.set(s.raceRound, (m.get(s.raceRound) ?? 0) + s.totalPoints);
        roundPointsByUser.set(s.userId, m);
    }
    const cumulative = new Map<string, number>(memberUsers.map(u => [u.id, 0]));
    const rankHistory = new Map<string, number[]>(memberUsers.map(u => [u.id, []]));
    const cumHistory = new Map<string, number[]>(memberUsers.map(u => [u.id, []]));
    const leaderRounds = new Map<string, number>();
    for (const round of roundOrder) {
        for (const u of memberUsers) {
            cumulative.set(u.id, cumulative.get(u.id)! + (roundPointsByUser.get(u.id)?.get(round) ?? 0));
            cumHistory.get(u.id)!.push(cumulative.get(u.id)!);
        }
        const ranks = rankBy(memberUsers, u => cumulative.get(u.id)!);
        for (const u of memberUsers) {
            const r = ranks.get(u)!;
            rankHistory.get(u.id)!.push(r);
            if (r === 1) leaderRounds.set(u.id, (leaderRounds.get(u.id) ?? 0) + 1);
        }
    }

    // ── Round winners / last places (GP sessions only) ──
    const gpByRound = new Map<number, SWScore[]>();
    for (const s of memberScores) {
        if (s.isSprint) continue;
        const arr = gpByRound.get(s.raceRound) ?? [];
        arr.push(s);
        gpByRound.set(s.raceRound, arr);
    }
    const roundWins = new Map<string, number>();
    const lastPlaces = new Map<string, number>();
    const raceAvgs: { round: number; avg: number }[] = [];
    for (const [round, arr] of gpByRound) {
        if (arr.length < 2) continue;
        const max = Math.max(...arr.map(s => s.totalPoints));
        const min = Math.min(...arr.map(s => s.totalPoints));
        raceAvgs.push({ round, avg: mean(arr.map(s => s.totalPoints)) });
        if (max === min) continue;
        for (const s of arr) {
            if (s.totalPoints === max) roundWins.set(s.userId, (roundWins.get(s.userId) ?? 0) + 1);
            if (s.totalPoints === min) lastPlaces.set(s.userId, (lastPlaces.get(s.userId) ?? 0) + 1);
        }
    }

    // ── Season predictions ──
    const svByUser = new Map<string, SWSeasonVote[]>();
    for (const v of seasonVotes) {
        if (!memberIds.has(v.userId)) continue;
        const arr = svByUser.get(v.userId) ?? [];
        arr.push(v);
        svByUser.set(v.userId, arr);
    }

    const half = Math.floor(roundOrder.length / 2);
    const windowSize = Math.min(5, Math.max(1, Math.floor(roundOrder.length / 3)));
    const firstRounds = new Set(roundOrder.slice(0, windowSize));
    const lastRounds = new Set(roundOrder.slice(-windowSize));

    // ── Build metrics ──
    const metrics = new Map<string, Metrics>();
    for (const u of memberUsers) {
        const my = memberScores.filter(s => s.userId === u.id);
        const m: Metrics = {
            id: u.id,
            total: 0,
            perfects: 0,
            roundPoints: roundPointsByUser.get(u.id) ?? new Map(),
            raceScores: [],
            sprintTotal: 0,
            bonusP1Count: 0,
            podiumCount: 0,
            extrasTotal: 0,
            fallbackCount: 0,
            ownVoteRounds: input.ownVoteRounds[u.id] ?? 0,
            deviations: [],
            driverPoints: new Map(),
            driverErr: new Map(),
            driverPredSum: new Map(),
            p1Picks: new Map(),
            p1PickWins: new Map(),
            p1Total: 0,
            roundWins: roundWins.get(u.id) ?? 0,
            lastPlaces: lastPlaces.get(u.id) ?? 0,
            leaderRounds: leaderRounds.get(u.id) ?? 0,
            rankHistory: rankHistory.get(u.id) ?? [],
            maxRace: null,
            minRace: null,
            std: 0,
            firstN: 0,
            lastN: 0,
            climb: 0,
            contrarian: 0,
            seasonPredScore: 0,
            seasonExact: 0,
            seasonClose: 0,
            hasSeasonPrediction: false,
            championCorrect: false,
            favOptimism: null,
        };

        const contrarianDiffs: number[] = [];
        const favDiffs: number[] = [];
        for (const s of my) {
            m.total += s.totalPoints;
            m.perfects += s.perfectPredictions;
            if (firstRounds.has(s.raceRound)) m.firstN += s.totalPoints;
            if (lastRounds.has(s.raceRound)) m.lastN += s.totalPoints;
            const d = s.details ?? {};
            if ((d.bonusP1 ?? 0) > 0) m.bonusP1Count++;
            if ((d.bonusPodium ?? 0) > 0) m.podiumCount++;
            m.extrasTotal += d.extraTotal ?? 0;
            if (s.isSprint) {
                m.sprintTotal += s.totalPoints;
            } else {
                m.raceScores.push({ round: s.raceRound, points: s.totalPoints });
                if (d.fromSeason) m.fallbackCount++;
            }
            const results = s.isSprint ? raceByRound.get(s.raceRound)?.sprintResults : raceByRound.get(s.raceRound)?.results;
            for (const p of d.predictions ?? []) {
                m.driverPoints.set(p.driverId, (m.driverPoints.get(p.driverId) ?? 0) + (p.points ?? 0));
                const ps = m.driverPredSum.get(p.driverId) ?? { sum: 0, n: 0 };
                ps.sum += p.predictedPos;
                ps.n++;
                m.driverPredSum.set(p.driverId, ps);
                if (p.actualPos != null) {
                    const err = Math.abs(p.predictedPos - p.actualPos);
                    m.deviations.push(err);
                    const de = m.driverErr.get(p.driverId) ?? { sum: 0, n: 0 };
                    de.sum += err;
                    de.n++;
                    m.driverErr.set(p.driverId, de);
                    if (u.favoriteDriverId && p.driverId === u.favoriteDriverId) favDiffs.push(p.actualPos - p.predictedPos);
                }
                if (!s.isSprint) {
                    if (p.predictedPos === 1) {
                        m.p1Total++;
                        m.p1Picks.set(p.driverId, (m.p1Picks.get(p.driverId) ?? 0) + 1);
                        if (results?.[0] === p.driverId) m.p1PickWins.set(p.driverId, (m.p1PickWins.get(p.driverId) ?? 0) + 1);
                    }
                    const c = consensus.get(`${s.raceRound}|${p.driverId}`);
                    if (c && c.n > 1) contrarianDiffs.push(Math.abs(p.predictedPos - c.sum / c.n));
                }
            }
        }

        m.contrarian = mean(contrarianDiffs);
        m.favOptimism = favDiffs.length ? mean(favDiffs) : null;
        if (m.raceScores.length) {
            m.maxRace = m.raceScores.reduce((a, b) => (b.points > a.points ? b : a));
            m.minRace = m.raceScores.reduce((a, b) => (b.points < a.points ? b : a));
            m.std = stdDev(m.raceScores.map(r => r.points));
        }
        if (m.rankHistory.length > 2 && half > 0) {
            m.climb = m.rankHistory[half - 1] - m.rankHistory[m.rankHistory.length - 1];
        }

        const sv = (svByUser.get(u.id) ?? []).sort((a, b) => a.position - b.position);
        if (sv.length && actualOrder.length) {
            m.hasSeasonPrediction = true;
            sv.forEach((v, i) => {
                const actual = actualOrder.indexOf(v.driverId);
                if (actual === -1) return;
                const diff = Math.abs(i - actual);
                m.seasonPredScore += Math.max(0, 3 - diff);
                if (diff === 0) m.seasonExact++;
                if (diff <= 2) m.seasonClose++;
            });
            m.championCorrect = sv[0]?.driverId === actualChampion;
        }

        metrics.set(u.id, m);
    }

    const all = [...metrics.values()];

    // ───────────────────────── Awards ─────────────────────────
    const awards: SWAward[] = [];
    const awarded = new Map<string, number>(memberUsers.map(u => [u.id, 0]));
    const maxWinners = Math.max(1, Math.ceil(n / 3));

    type Def = {
        id: string;
        emoji: string;
        title: string;
        tone: SWAward["tone"];
        metric: (m: Metrics) => number | null;
        dir: "max" | "min";
        min?: number; // minimum best value for the award to make sense (dir max)
        minPlayers?: number;
        value: (v: number, m: Metrics) => string;
        rankValue?: (v: number, m: Metrics) => string;
        description: (v: number, m: Metrics) => string;
    };

    const defs: Def[] = [
        {
            id: "champion", emoji: "🏆", title: "Mistrz Typera", tone: "gold", dir: "max", min: 1,
            metric: m => m.total,
            value: v => pkt(v),
            description: () => "Najwyższa suma punktów zdobytych we wszystkich wyścigach, sprintach i typach dodatkowych w całym sezonie.",
        },
        {
            id: "sniper", emoji: "🎯", title: "Snajper", tone: "red", dir: "max", min: 1,
            metric: m => m.perfects,
            value: v => `${v} ${pl(v, "trafienie", "trafienia", "trafień")}`,
            rankValue: v => `${v} ideal.`,
            description: () => "Najwięcej kierowców wytypowanych na dokładnej pozycji końcowej. Celownik skalibrowany co do metra.",
        },
        {
            id: "record", emoji: "🔥", title: "Rekord rundy", tone: "amber", dir: "max", min: 1,
            metric: m => m.maxRace?.points ?? null,
            value: (v, m) => `${pkt(v)} · ${labelOf(m.maxRace!.round)}`,
            description: () => "Najlepszy pojedynczy wynik zdobyty podczas jednego weekendu Grand Prix w całym sezonie.",
        },
        {
            id: "round_king", emoji: "🥇", title: "Król rund", tone: "gold", dir: "max", min: 1,
            metric: m => m.roundWins,
            value: v => `${v} ${pl(v, "wygrana runda", "wygrane rundy", "wygranych rund")}`,
            rankValue: v => `${v}× wygrana`,
            description: () => "Najwięcej weekendów Grand Prix zakończonych z najwyższą liczbą punktów w całej grupie.",
        },
        {
            id: "leader", emoji: "👑", title: "Lider klasyfikacji", tone: "purple", dir: "max", min: 1,
            metric: m => m.leaderRounds,
            value: v => `${v} ${pl(v, "runda", "rundy", "rund")} na P1`,
            rankValue: v => `${v} ${pl(v, "runda", "rundy", "rund")}`,
            description: () => "Najdłuższy czas spędzony na 1. miejscu klasyfikacji generalnej na przestrzeni sezonu.",
        },
        {
            id: "oracle", emoji: "🔮", title: "Wyrocznia P1", tone: "purple", dir: "max", min: 1,
            metric: m => m.bonusP1Count,
            value: v => `${v}× trafiony zwycięzca`,
            rankValue: v => `${v}× P1`,
            description: () => "Najwięcej poprawnie przewidzianych zwycięzców wyścigów Grand Prix.",
        },
        {
            id: "podium", emoji: "🍾", title: "Podium perfekcjonista", tone: "gold", dir: "max", min: 1,
            metric: m => m.podiumCount,
            value: v => `${v}× idealne podium`,
            rankValue: v => `${v}× podium`,
            description: () => "Najwięcej razy wytypowane bezbłędne całe podium (P1, P2 i P3 we właściwej kolejności).",
        },
        {
            id: "extras", emoji: "🎲", title: "Mistrz dodatków", tone: "pink", dir: "max", min: 1,
            metric: m => m.extrasTotal,
            value: v => `${pkt(v)} z typów dodatkowych`,
            rankValue: v => pkt(v),
            description: () => "Najwyższy dorobek z typów bonusowych: Kierowca Dnia, najszybsze okrążenie, DNF-y i kolizje.",
        },
        {
            id: "ruler", emoji: "📏", title: "Linijka", tone: "cyan", dir: "min",
            metric: m => (m.deviations.length ? round1(mean(m.deviations)) : null),
            value: v => `śr. ${v} poz. odchylenia`,
            rankValue: v => `±${v} poz.`,
            description: () => "Najmniejszy średni błąd między typowaną a faktyczną pozycją kierowców na mecie.",
        },
        {
            id: "chaos", emoji: "🌪️", title: "Generator chaosu", tone: "gray", dir: "max",
            metric: m => (m.deviations.length ? round1(mean(m.deviations)) : null),
            value: v => `śr. ${v} poz. odchylenia`,
            rankValue: v => `±${v} poz.`,
            description: () => "Największe średnie odchylenie od wyników na torze — typy grane sercem i na sensacje.",
        },
        {
            id: "steady", emoji: "🧊", title: "Oaza spokoju", tone: "blue", dir: "min", minPlayers: 3,
            metric: m => (m.raceScores.length >= 3 ? round1(m.std) : null),
            value: v => `±${v} pkt między rundami`,
            rankValue: v => `±${v} pkt`,
            description: () => "Najmniejsze wahania punktowe z wyścigu na wyścig — równa, przewidywalna forma przez cały rok.",
        },
        {
            id: "rollercoaster", emoji: "🎢", title: "Rollercoaster", tone: "pink", dir: "max", minPlayers: 3,
            metric: m => (m.raceScores.length >= 3 ? round1(m.std) : null),
            value: v => `±${v} pkt między rundami`,
            rankValue: v => `±${v} pkt`,
            description: () => "Największy rozrzut wyników między kolejnymi rundami — od spektakularnych wygranych po bolesne wpadki.",
        },
        {
            id: "cold_shower", emoji: "🥶", title: "Zimny prysznic", tone: "blue", dir: "min",
            metric: m => m.minRace?.points ?? null,
            value: (v, m) => `${pkt(v)} · ${labelOf(m.minRace!.round)}`,
            description: () => "Najniższy wynik zdobyty w pojedynczym Grand Prix. Każdemu się zdarza — tu zabolało najbardziej.",
        },
        {
            id: "lantern", emoji: "🏮", title: "Czerwona latarnia", tone: "red", dir: "max", min: 1,
            metric: m => m.lastPlaces,
            value: v => `${v}× ostatni w rundzie`,
            rankValue: v => `${v}× ostatni`,
            description: () => "Najwięcej weekendów zakończonych na samym dole tabeli danej rundy. Ktoś musi pilnować tyłów.",
        },
        {
            id: "sprinter", emoji: "⚡", title: "Sprinter", tone: "amber", dir: "max", min: 1,
            metric: m => m.sprintTotal,
            value: v => `${pkt(v)} ze sprintów`,
            rankValue: v => pkt(v),
            description: () => "Najwięcej punktów wywalczonych w sobotnich wyścigach sprinterskich.",
        },
        {
            id: "strong_start", emoji: "🚀", title: "Rakieta ze startu", tone: "green", dir: "max", min: 1,
            metric: m => m.firstN,
            value: v => `${pkt(v)} w ${windowSize} pierwszych rundach`,
            rankValue: v => pkt(v),
            description: () => `Najlepsze otwarcie sezonu — najwyższa suma punktów w pierwszych ${windowSize} rundach.`,
        },
        {
            id: "strong_finish", emoji: "🏁", title: "Mocny finisz", tone: "green", dir: "max", min: 1,
            metric: m => m.lastN,
            value: v => `${pkt(v)} w ${windowSize} ostatnich rundach`,
            rankValue: v => pkt(v),
            description: () => `Najmocniejsza końcówka roku — najwięcej punktów zebranych w ostatnich ${windowSize} rundach.`,
        },
        {
            id: "climber", emoji: "📈", title: "Wspinacz", tone: "green", dir: "max", min: 1,
            metric: m => m.climb,
            value: v => `+${v} ${pl(v, "pozycja", "pozycje", "pozycji")} w 2. połowie`,
            rankValue: v => `+${v} poz.`,
            description: () => "Największy awans w tabeli generalnej od półmetka do końca sezonu.",
        },
        {
            id: "faller", emoji: "🪂", title: "Spadochroniarz", tone: "gray", dir: "max", min: 1,
            metric: m => -m.climb,
            value: v => `−${v} ${pl(v, "pozycja", "pozycje", "pozycji")} w 2. połowie`,
            rankValue: v => `−${v} poz.`,
            description: () => "Najwięcej pozycji utraconych w klasyfikacji generalnej w drugiej połowie sezonu.",
        },
        {
            id: "prophet", emoji: "🧙", title: "Prorok sezonu", tone: "purple", dir: "max", min: 1,
            metric: m => (m.hasSeasonPrediction ? m.seasonPredScore : null),
            value: (v, m) => `${m.seasonExact} ${pl(m.seasonExact, "idealna pozycja", "idealne pozycje", "idealnych pozycji")} w klasyfikacji`,
            rankValue: (v, m) => `${v} pkt (${m.seasonExact} ideal.)`,
            description: () => "Przedsezonowa kolejność kierowców najbliższa końcowej tabeli Mistrzostw Świata F1.",
        },
        {
            id: "hipster", emoji: "🦄", title: "Hipster", tone: "pink", dir: "max",
            metric: m => (m.contrarian > 0 ? round1(m.contrarian) : null),
            value: v => `śr. ${v} poz. od typów grupy`,
            rankValue: v => `±${v} poz.`,
            description: () => "Typy najbardziej odmienne od reszty grupy. Odwaga pójścia pod prąd zamiast kopiowania faworytów.",
        },
        {
            id: "herd", emoji: "🐑", title: "Głos ludu", tone: "cyan", dir: "min",
            metric: m => (m.contrarian > 0 ? round1(m.contrarian) : null),
            value: v => `śr. ${v} poz. od typów grupy`,
            rankValue: v => `±${v} poz.`,
            description: () => "Typy najbliższe średniej całej grupy — zgodność z większością głosów.",
        },
        {
            id: "autopilot", emoji: "😴", title: "Autopilot", tone: "gray", dir: "max", min: 1,
            metric: m => m.fallbackCount,
            value: v => `${v} ${pl(v, "runda", "rundy", "rund")} na typach sezonowych`,
            rankValue: v => `${v} ${pl(v, "runda", "rundy", "rund")}`,
            description: () => "Najwięcej weekendów bez wysłanych własnych typów — punkty zbierała przedsezonowa kolejność.",
        },
        {
            id: "loyal", emoji: "❤️", title: "Serce nie sługa", tone: "red", dir: "max", min: 0.5,
            metric: m => (m.favOptimism != null ? round1(m.favOptimism) : null),
            value: (v, m) => `${dName(userById.get(m.id)?.favoriteDriverId)} średnio ${v} poz. za wysoko`,
            rankValue: (v, m) => `${lastName(dName(userById.get(m.id)?.favoriteDriverId))} +${v}`,
            description: () => "Największy optymizm wobec ulubionego kierowcy — stawiany regularnie wyżej, niż kończył na mecie.",
        },
    ];

    const buildTop3 = <T extends { id: string; v: number }>(
        entries: T[],
        dir: "max" | "min",
        format: (entry: T) => string,
        minPositive?: number,
    ): SWAwardRankEntry[] | undefined => {
        const filtered =
            dir === "max" && minPositive != null ? entries.filter(e => e.v >= minPositive) : entries;
        if (filtered.length < 2) return undefined;

        const sorted = [...filtered].sort((a, b) => (dir === "max" ? b.v - a.v : a.v - b.v));
        const best = sorted[0].v;
        const worst = sorted[sorted.length - 1].v;

        const ranked: SWAwardRankEntry[] = [];
        for (let i = 0; i < sorted.length && ranked.length < 3; i++) {
            const e = sorted[i];
            const rank = i > 0 && e.v === sorted[i - 1].v ? ranked[i - 1].rank : i + 1;
            let barPercent = 100;
            if (dir === "max") {
                barPercent = best > 0 ? Math.max(20, Math.round((e.v / best) * 100)) : 100;
            } else if (best === worst) {
                barPercent = 100;
            } else {
                // For "min" awards (e.g. lowest error / lowest GP score), #1 gets 100%, others scale down smoothly
                const span = Math.max(0.001, worst - best);
                barPercent = Math.max(28, Math.round(100 - ((e.v - best) / span) * 65));
            }
            ranked.push({
                userId: e.id,
                rank,
                value: format(e),
                barPercent,
            });
        }
        return ranked.length >= 2 ? ranked : undefined;
    };

    // Ensure "loyal" only counts real favourites (users with a favourite driver)
    const giveAward = (a: SWAward) => {
        awards.push(a);
        for (const w of a.winners) awarded.set(w, (awarded.get(w) ?? 0) + 1);
    };

    for (const def of defs) {
        if (n < (def.minPlayers ?? 2)) continue;
        const vals = all.map(m => ({ m, v: def.metric(m) })).filter(x => x.v != null && Number.isFinite(x.v)) as { m: Metrics; v: number }[];
        if (vals.length < 2) continue;
        const best = def.dir === "max" ? Math.max(...vals.map(x => x.v)) : Math.min(...vals.map(x => x.v));
        if (def.dir === "max" && def.min != null && best < def.min) continue;
        const winners = vals.filter(x => x.v === best);
        if (winners.length > maxWinners) continue;
        // Skip awards where everybody has the same value (no differentiation)
        if (winners.length === vals.length) continue;

        const fmtRank = def.rankValue ?? def.value;
        const top3 = buildTop3(
            vals.map(x => ({ id: x.m.id, v: x.v, m: x.m })),
            def.dir,
            e => fmtRank(e.v, e.m),
            def.min != null ? (def.min > 0 ? Math.min(def.min, 0.1) : undefined) : undefined,
        );

        giveAward({
            id: def.id,
            emoji: def.emoji,
            title: def.title,
            tone: def.tone,
            value: def.value(best, winners[0].m),
            description: def.description(best, winners[0].m),
            winners: winners.map(w => w.m.id),
            top3,
        });
    }

    // Champion predicted correctly (can be shared) — binary achievement, no Top 3
    const champPickers = all.filter(m => m.championCorrect);
    if (actualChampion && champPickers.length > 0 && champPickers.length <= Math.max(1, Math.ceil(n / 2))) {
        giveAward({
            id: "champ_called",
            emoji: "🔭",
            title: "Widział to w marcu",
            tone: "gold",
            value: `${lastName(dName(actualChampion))} na mistrza`,
            description: "Mistrz Świata F1 trafnie wskazany jeszcze przed pierwszym wyścigiem sezonu.",
            winners: champPickers.map(m => m.id),
        });
    }

    // ── Guarantee: every member gets at least one award ──
    // Driver-based awards: "Ekspert od X" (most points on driver X) & "Fan nr 1: X" (most P1 picks of X)
    type Candidate = { award: SWAward; margin: number; key: string };
    const usedKeys = new Set<string>();

    const driverIds = [...new Set(all.flatMap(m => [...m.driverPoints.keys()]))];
    const expertCandidates = (uid: string): Candidate[] => {
        const out: Candidate[] = [];
        for (const d of driverIds) {
            const key = `expert:${d}`;
            if (usedKeys.has(key)) continue;
            const pts = all.map(m => ({ id: m.id, v: m.driverPoints.get(d) ?? 0 })).sort((a, b) => b.v - a.v);
            if (!pts.length || pts[0].v <= 0) continue;
            const top = pts.filter(p => p.v === pts[0].v);
            if (top.length !== 1 || top[0].id !== uid) continue;
            const margin = pts[0].v - (pts[1]?.v ?? 0);
            out.push({
                key,
                margin,
                award: {
                    id: `expert_${d}`,
                    emoji: "🧠",
                    title: `Ekspert od ${lastName(dName(d))}`,
                    tone: "blue",
                    value: `${pkt(pts[0].v)} z typów na ${lastName(dName(d))}`,
                    description: `Nikt nie rozgryzł ${dName(d)} tak dobrze. Najwięcej punktów zdobytych na tym kierowcy w całej grupie.`,
                    winners: [uid],
                    top3: buildTop3(pts, "max", e => pkt(e.v), 1),
                },
            });
        }
        return out;
    };
    const fanCandidates = (uid: string): Candidate[] => {
        const out: Candidate[] = [];
        for (const d of driverIds) {
            const key = `fan:${d}`;
            if (usedKeys.has(key)) continue;
            const picks = all.map(m => ({ id: m.id, v: m.p1Picks.get(d) ?? 0 })).sort((a, b) => b.v - a.v);
            if (!picks.length || picks[0].v <= 0) continue;
            const top = picks.filter(p => p.v === picks[0].v);
            if (top.length !== 1 || top[0].id !== uid) continue;
            out.push({
                key,
                margin: (picks[0].v - (picks[1]?.v ?? 0)) * 2,
                award: {
                    id: `fan_${d}`,
                    emoji: "📣",
                    title: `Fan nr 1: ${lastName(dName(d))}`,
                    tone: "red",
                    value: `${picks[0].v}× typowany na zwycięzcę`,
                    description: `Najwięcej głosów na ${dName(d)} jako zwycięzcę wyścigu w całej grupie.`,
                    winners: [uid],
                    top3: buildTop3(picks, "max", e => `${e.v}× na P1`, 1),
                },
            });
        }
        return out;
    };

    // Process members with the fewest data first (they have fewest options)
    const uncovered = all.filter(m => (awarded.get(m.id) ?? 0) === 0).sort((a, b) => a.total - b.total);
    for (const m of uncovered) {
        const cands = [...fanCandidates(m.id), ...expertCandidates(m.id)].sort((a, b) => b.margin - a.margin);
        if (cands.length) {
            usedKeys.add(cands[0].key);
            giveAward(cands[0].award);
            continue;
        }
        // Personal fallback — always available
        const bestDriver = [...m.driverPoints.entries()].sort((a, b) => b[1] - a[1])[0];
        const roundsPlayed = m.raceScores.length;
        if (bestDriver && bestDriver[1] > 0) {
            giveAward({
                id: `personal_${m.id}`,
                emoji: "🤝",
                title: `Duet z ${lastName(dName(bestDriver[0]))}`,
                tone: "green",
                value: `${pkt(bestDriver[1])} z typów na ${lastName(dName(bestDriver[0]))}`,
                description: `${dName(bestDriver[0])} — najpewniejszy punkt w typach przez cały sezon.`,
                winners: [m.id],
                personal: true,
            });
        } else {
            giveAward({
                id: `personal_${m.id}`,
                emoji: "🫡",
                title: "Weteran padoku",
                tone: "gray",
                value: `${roundsPlayed} ${pl(roundsPlayed, "runda", "rundy", "rund")} w grze`,
                description: "Obecność w padoku przez cały sezon — a to liczy się najbardziej.",
                winners: [m.id],
                personal: true,
            });
        }
    }

    // ───────────────────────── Standings ─────────────────────────
    const finalRanks = rankBy(all, m => m.total);
    const standings: SWStanding[] = all
        .map(m => {
            const u = userById.get(m.id)!;
            return {
                userId: m.id,
                name: u.name,
                avatar: u.avatar,
                points: m.total,
                perfects: m.perfects,
                rank: finalRanks.get(m)!,
                rankHistory: m.rankHistory,
                pointsHistory: cumHistory.get(m.id) ?? [],
                roundPointsHistory: roundOrder.map(round => roundPointsByUser.get(m.id)?.get(round) ?? 0),
            };
        })
        .sort((a, b) => a.rank - b.rank || b.perfects - a.perfects || a.name.localeCompare(b.name));

    // ───────────────────────── Group stats ─────────────────────────
    const groupP1 = new Map<string, number>();
    let groupP1Total = 0;
    for (const m of all) {
        for (const [d, c] of m.p1Picks) {
            groupP1.set(d, (groupP1.get(d) ?? 0) + c);
            groupP1Total += c;
        }
    }
    const topP1Sorted = [...groupP1.entries()].sort((a, b) => b[1] - a[1]);
    const topP1 = topP1Sorted[0];
    const topP1Picks = topP1Sorted.slice(0, 3).map(([slug, count]) => ({
        driver: dName(slug),
        count,
        percent: Math.round((count / Math.max(1, groupP1Total)) * 100),
        color: dColor(slug),
    }));

    // Under/over-rated: group avg predicted position vs avg actual position (GP only)
    const predAgg = new Map<string, { pred: number; act: number; n: number }>();
    for (const s of memberScores) {
        if (s.isSprint) continue;
        for (const p of s.details?.predictions ?? []) {
            if (p.actualPos == null) continue;
            const a = predAgg.get(p.driverId) ?? { pred: 0, act: 0, n: 0 };
            a.pred += p.predictedPos;
            a.act += p.actualPos;
            a.n++;
            predAgg.set(p.driverId, a);
        }
    }
    const diffs = [...predAgg.entries()]
        .filter(([, a]) => a.n >= Math.max(3, n))
        .map(([d, a]) => ({ d, diff: round1((a.pred - a.act) / a.n) }));
    const underrated = diffs.length ? diffs.reduce((a, b) => (b.diff > a.diff ? b : a)) : null;
    const overrated = diffs.length ? diffs.reduce((a, b) => (b.diff < a.diff ? b : a)) : null;

    const hardest = raceAvgs.length ? raceAvgs.reduce((a, b) => (b.avg < a.avg ? b : a)) : null;
    const easiest = raceAvgs.length ? raceAvgs.reduce((a, b) => (b.avg > a.avg ? b : a)) : null;

    // Pre-season champion predictions breakdown for every participant
    const championPredictions: SWChampPredictionRow[] = [];
    if (actualChampion) {
        for (const u of memberUsers) {
            const sv = (svByUser.get(u.id) ?? []).sort((a, b) => a.position - b.position);
            if (!sv.length) continue;
            const pickSlug = sv[0].driverId;
            const correct = pickSlug === actualChampion;
            const champIdx = sv.findIndex(v => v.driverId === actualChampion);
            const champPredictedAt = champIdx === -1 ? null : champIdx + 1;
            const pickActualIdx = actualOrder.indexOf(pickSlug);
            const actualFinishOfPick = pickActualIdx === -1 ? null : pickActualIdx + 1;
            const offBy = correct
                ? 0
                : champPredictedAt != null
                  ? champPredictedAt - 1
                  : actualFinishOfPick != null
                    ? actualFinishOfPick - 1
                    : null;
            championPredictions.push({
                userId: u.id,
                predictedDriver: dName(pickSlug),
                predictedDriverColor: dColor(pickSlug),
                actualFinishOfPick,
                champPredictedAt,
                offBy,
                correct,
            });
        }
        championPredictions.sort((a, b) => {
            if (a.correct !== b.correct) return a.correct ? -1 : 1;
            const oa = a.offBy ?? 999;
            const ob = b.offBy ?? 999;
            if (oa !== ob) return oa - ob;
            return (userById.get(a.userId)?.name ?? "").localeCompare(userById.get(b.userId)?.name ?? "");
        });
    }

    const gpScores = memberScores.filter(s => !s.isSprint);
    const group: SWGroup = {
        roundsCount: completedRaces.filter(r => r.completed).length,
        sprintsCount: completedRaces.filter(r => r.hasSprint && r.sprintCompleted).length,
        membersCount: n,
        totalVotesCast: input.totalVotesCast,
        totalPoints: all.reduce((s, m) => s + m.total, 0),
        totalPerfects: all.reduce((s, m) => s + m.perfects, 0),
        avgPerRace: Math.round(mean(gpScores.map(s => s.totalPoints))),
        mostPickedWinner: topP1
            ? { driver: dName(topP1[0]), count: topP1[1], percent: Math.round((topP1[1] / Math.max(1, groupP1Total)) * 100), color: dColor(topP1[0]) }
            : null,
        topP1Picks,
        actualStandings: actualOrder.slice(0, 10).map(slug => ({
            driver: dName(slug),
            team: driverMap.get(slug)?.teamName ?? "",
            points: champPts.get(slug) ?? 0,
            wins: champWins.get(slug) ?? 0,
            color: dColor(slug),
        })),
        underrated: underrated && underrated.diff > 0 ? { driver: dName(underrated.d), diff: underrated.diff, color: dColor(underrated.d) } : null,
        overrated: overrated && overrated.diff < 0 ? { driver: dName(overrated.d), diff: -overrated.diff, color: dColor(overrated.d) } : null,
        hardestRace: hardest ? { label: labelOf(hardest.round), avg: round1(hardest.avg) } : null,
        easiestRace: easiest ? { label: labelOf(easiest.round), avg: round1(easiest.avg) } : null,
        championPickedBy: champPickers.length,
        championPredictions,
    };

    // ───────────────────────── Pre-season Prediction Leaderboard ─────────────────────────
    const predEligible = all.filter(m => m.hasSeasonPrediction);
    const predRanks = rankBy(predEligible, m => m.seasonPredScore);
    const seasonPredictionStandings: SWSeasonPredStanding[] = predEligible
        .map(m => {
            const u = userById.get(m.id)!;
            const sv = (svByUser.get(m.id) ?? []).sort((a, b) => a.position - b.position);
            const errs = sv
                .map((v, i) => {
                    const a = actualOrder.indexOf(v.driverId);
                    return a === -1 ? null : Math.abs(i - a);
                })
                .filter((x): x is number => x != null);
            return {
                userId: m.id,
                name: u.name,
                avatar: u.avatar,
                rank: predRanks.get(m) ?? 1,
                score: m.seasonPredScore,
                maxScore: sv.length * 3,
                exact: m.seasonExact,
                close: m.seasonClose,
                avgError: errs.length ? round1(mean(errs)) : 0,
                championCorrect: m.championCorrect,
                predictedChampion: sv[0] ? dName(sv[0].driverId) : null,
            };
        })
        .sort(
            (a, b) =>
                a.rank - b.rank ||
                b.exact - a.exact ||
                a.avgError - b.avgError ||
                a.name.localeCompare(b.name),
        );

    // ───────────────────────── Personal ─────────────────────────
    let me: SWPersonal | null = null;
    const vm = input.viewerId ? metrics.get(input.viewerId) : undefined;
    if (vm) {
        const u = userById.get(vm.id)!;
        const myRank = finalRanks.get(vm)!;
        const roundsPlayed = new Set([...vm.roundPoints.keys()]).size;
        const history: SWRoundPoint[] = roundOrder.map((round, i) => ({
            round,
            label: roundLabels[i],
            points: vm.roundPoints.get(round) ?? 0,
            cumulative: cumHistory.get(vm.id)![i],
            rank: vm.rankHistory[i],
        }));

        const favP1 = [...vm.p1Picks.entries()].sort((a, b) => b[1] - a[1])[0];
        const bestDriver = [...vm.driverPoints.entries()].sort((a, b) => b[1] - a[1])[0];
        const nemesis = [...vm.driverErr.entries()]
            .filter(([, e]) => e.n >= 3)
            .map(([d, e]) => ({ d, avg: e.sum / e.n }))
            .sort((a, b) => b.avg - a.avg)[0];

        // Season prediction (full ranking + diffs)
        let seasonPrediction: SWPersonal["seasonPrediction"] = null;
        const sv = (svByUser.get(vm.id) ?? []).sort((a, b) => a.position - b.position);
        if (sv.length && actualOrder.length) {
            const full: SWSeasonPredRow[] = sv.map((v, i) => {
                const a = actualOrder.indexOf(v.driverId);
                const actualPos = a === -1 ? null : a + 1;
                return {
                    pos: i + 1,
                    driver: dName(v.driverId),
                    actualPos,
                    diff: actualPos == null ? null : actualPos - (i + 1),
                    color: dColor(v.driverId),
                };
            });
            const validErrs = full.map(f => (f.diff == null ? null : Math.abs(f.diff))).filter((x): x is number => x != null);
            seasonPrediction = {
                predictedChampion: dName(sv[0].driverId),
                championCorrect: vm.championCorrect,
                exact: vm.seasonExact,
                close: vm.seasonClose,
                avgError: validErrs.length ? round1(mean(validErrs)) : 0,
                score: vm.seasonPredScore,
                maxScore: sv.length * 3,
                rankInGroup: predRanks.get(vm) ?? 0,
                top: full.slice(0, 5).map(f => ({ pos: f.pos, driver: f.driver, actualPos: f.actualPos, color: f.color })),
                full,
            };
        }

        // Season extras
        const countBy = (vals: (string | null)[]) => {
            const c = new Map<string, number>();
            vals.forEach(v => v && c.set(v, (c.get(v) ?? 0) + 1));
            const max = Math.max(0, ...c.values());
            return { leaders: [...c.entries()].filter(([, x]) => x === max && max > 0).map(([k]) => k), max };
        };
        const seasonExtras: SWPersonal["seasonExtras"] = [];
        const fl = countBy(completedRaces.map(r => r.actualFastestLap));
        if (u.fastestLapDriverId && fl.leaders.length) {
            seasonExtras.push({
                label: "Najwięcej najszybszych okrążeń",
                predicted: dName(u.fastestLapDriverId),
                actual: `${fl.leaders.map(d => lastName(dName(d))).join(" / ")} (${fl.max})`,
                correct: fl.leaders.includes(u.fastestLapDriverId),
            });
        }
        const dotd = countBy(completedRaces.map(r => r.actualDotd));
        if (u.mostDotdDriverId && dotd.leaders.length) {
            seasonExtras.push({
                label: "Najwięcej tytułów Kierowcy Dnia",
                predicted: dName(u.mostDotdDriverId),
                actual: `${dotd.leaders.map(d => lastName(dName(d))).join(" / ")} (${dotd.max})`,
                correct: dotd.leaders.includes(u.mostDotdDriverId),
            });
        }
        const firstRace = completedRaces.find(r => r.completed);
        if (u.firstRaceCollision != null && firstRace?.actualStartCollision != null) {
            seasonExtras.push({
                label: `Kolizja na starcie (${labelOf(firstRace.round)})`,
                predicted: u.firstRaceCollision ? "Tak" : "Nie",
                actual: firstRace.actualStartCollision ? "Tak" : "Nie",
                correct: u.firstRaceCollision === firstRace.actualStartCollision,
            });
        }

        const avgDev = round1(mean(vm.deviations));
        const pctOf = (val: number, vals: number[], invert = false) => {
            if (vals.length <= 1) return 68;
            const min = Math.min(...vals);
            const max = Math.max(...vals);
            if (max === min) return 68;
            const raw = (val - min) / (max - min);
            return Math.round(24 + (invert ? 1 - raw : raw) * 74);
        };
        const firstHalfPts = history.slice(0, Math.max(1, half)).map(h => h.points);
        const secondHalfPts = history.slice(Math.max(1, half)).map(h => h.points);
        const dna = {
            precision: pctOf(avgDev, all.map(x => round1(mean(x.deviations))), true),
            consistency: pctOf(vm.std, all.map(x => x.std), true),
            boldness: pctOf(vm.contrarian, all.map(x => x.contrarian)),
            clutch: pctOf(
                vm.roundWins * 3 + vm.bonusP1Count * 2 + vm.podiumCount * 4 + vm.lastN * 0.05,
                all.map(x => x.roundWins * 3 + x.bonusP1Count * 2 + x.podiumCount * 4 + x.lastN * 0.05),
            ),
        };

        me = {
            points: vm.total,
            rank: myRank,
            totalMembers: n,
            beatPercent: n > 1 ? Math.round((all.filter(m => m.total < vm.total).length / (n - 1)) * 100) : 100,
            perfects: vm.perfects,
            roundsPlayed,
            ownVoteRounds: vm.ownVoteRounds,
            fallbackRounds: vm.fallbackCount,
            avgPerRound: roundsPlayed ? round1(vm.total / roundsPlayed) : 0,
            roundWins: vm.roundWins,
            bonusP1Count: vm.bonusP1Count,
            podiumCount: vm.podiumCount,
            extrasPoints: vm.extrasTotal,
            sprintPoints: vm.sprintTotal,
            avgDeviation: avgDev,
            best: vm.maxRace ? { label: labelOf(vm.maxRace.round), points: vm.maxRace.points } : null,
            worst: vm.minRace ? { label: labelOf(vm.minRace.round), points: vm.minRace.points } : null,
            favouriteP1Pick: favP1
                ? { driver: dName(favP1[0]), count: favP1[1], total: vm.p1Total, actualWins: vm.p1PickWins.get(favP1[0]) ?? 0, color: dColor(favP1[0]) }
                : null,
            bestDriver: bestDriver ? { driver: dName(bestDriver[0]), points: bestDriver[1], color: dColor(bestDriver[0]) } : null,
            nemesisDriver: nemesis ? { driver: dName(nemesis.d), avgError: round1(nemesis.avg), color: dColor(nemesis.d) } : null,
            history,
            bestRank: vm.rankHistory.length ? Math.min(...vm.rankHistory) : myRank,
            worstRank: vm.rankHistory.length ? Math.max(...vm.rankHistory) : myRank,
            momentum: {
                climb: vm.climb,
                leaderRounds: vm.leaderRounds,
                firstHalfAvg: round1(mean(firstHalfPts)),
                secondHalfAvg: round1(mean(secondHalfPts)),
            },
            dna,
            seasonPrediction,
            seasonExtras,
            awardIds: awards.filter(a => a.winners.includes(vm.id)).map(a => a.id),
            persona: persona(vm, all, avgDev),
        };
    }

    // ───────────────────────── Interactive Multi-Slide Quiz (up to 4 questions) ─────────────────────────
    const quizzes: SWQuiz[] = [];
    const baseSeed = (input.viewerId ?? "group").split("").reduce((s, c) => s + c.charCodeAt(0), 0);
    const shuffleDeterministic = <T,>(items: T[], salt: number, keyOf: (t: T) => string): T[] =>
        [...items].sort((a, b) => {
            const ha = keyOf(a).split("").reduce((s, c) => s + c.charCodeAt(0) * 13, baseSeed + salt) % 97;
            const hb = keyOf(b).split("").reduce((s, c) => s + c.charCodeAt(0) * 13, baseSeed + salt) % 97;
            return ha - hb;
        });

    // Q1: Personal best GP (or group easiest GP fallback)
    if (vm && vm.maxRace && vm.raceScores.length >= 3) {
        const sortedRaces = [...vm.raceScores].sort((a, b) => b.points - a.points);
        const bestRace = sortedRaces[0];
        const midRace = sortedRaces[Math.floor(sortedRaces.length / 2)];
        const lowRace = sortedRaces[sortedRaces.length - 1];
        const uniqueChoices = [bestRace, midRace, lowRace].filter(
            (r, idx, arr) => arr.findIndex(o => o.round === r.round) === idx,
        );
        if (uniqueChoices.length === 3 && bestRace.points > midRace.points) {
            const ordered = shuffleDeterministic(uniqueChoices, 11, r => String(r.round));
            quizzes.push({
                id: "best-gp",
                tag: "Najlepszy weekend",
                question: "Które Grand Prix dało Ci najwięcej punktów?",
                subtitle: "Sprawdź, jak dobrze pamiętasz swój sezon",
                options: ordered.map(r => ({
                    id: String(r.round),
                    label: labelOf(r.round),
                    meta: `Runda ${r.round}`,
                })),
                correctId: String(bestRace.round),
                reveal: `${labelOf(bestRace.round)} — zdobyłeś wtedy aż ${bestRace.points} pkt!`,
            });
        }
    } else if (raceAvgs.length >= 3) {
        const sortedAvgs = [...raceAvgs].sort((a, b) => b.avg - a.avg);
        const picks = [sortedAvgs[0], sortedAvgs[Math.floor(sortedAvgs.length / 2)], sortedAvgs[sortedAvgs.length - 1]];
        if (picks[0].avg > picks[1].avg) {
            const ordered = shuffleDeterministic(picks, 13, r => String(r.round));
            quizzes.push({
                id: "easiest-gp",
                tag: "Punktobranie",
                question: "W którym Grand Prix grupa zdobyła średnio najwięcej punktów?",
                subtitle: "Najbardziej przewidywalny weekend sezonu",
                options: ordered.map(r => ({
                    id: String(r.round),
                    label: labelOf(r.round),
                    meta: `Runda ${r.round}`,
                })),
                correctId: String(picks[0].round),
                reveal: `${labelOf(picks[0].round)} — średnia grupy wyniosła aż ${round1(picks[0].avg)} pkt.`,
            });
        }
    }

    // Q2: Hardest GP of the season for the whole group
    if (raceAvgs.length >= 3) {
        const sortedAvgs = [...raceAvgs].sort((a, b) => a.avg - b.avg);
        const hard = sortedAvgs[0];
        const mid = sortedAvgs[Math.floor(sortedAvgs.length / 2)];
        const easy = sortedAvgs[sortedAvgs.length - 1];
        const picks = [hard, mid, easy].filter((r, i, a) => a.findIndex(o => o.round === r.round) === i);
        if (picks.length === 3 && hard.avg < mid.avg) {
            const ordered = shuffleDeterministic(picks, 23, r => String(r.round));
            quizzes.push({
                id: "hardest-gp",
                tag: "Najtrudniejszy GP",
                question: "Które Grand Prix okazało się najtrudniejsze dla całej grupy?",
                subtitle: "Weekend z najniższą średnią punktów",
                options: ordered.map(r => ({
                    id: String(r.round),
                    label: labelOf(r.round),
                    meta: `Runda ${r.round}`,
                })),
                correctId: String(hard.round),
                reveal: `${labelOf(hard.round)} — średnia grupy wyniosła tam zaledwie ${round1(hard.avg)} pkt.`,
            });
        }
    }

    // Q3: Personal top points driver (or most underrated driver for group)
    if (vm && vm.driverPoints.size >= 3) {
        const sortedDrivers = [...vm.driverPoints.entries()].sort((a, b) => b[1] - a[1]);
        const bestD = sortedDrivers[0];
        const midD = sortedDrivers[Math.min(3, Math.floor(sortedDrivers.length / 2))];
        const lowD = sortedDrivers[sortedDrivers.length - 1];
        const choices = [bestD, midD, lowD].filter((x, i, a) => a.findIndex(o => o[0] === x[0]) === i);
        if (choices.length === 3 && bestD[1] > midD[1]) {
            const ordered = shuffleDeterministic(choices, 37, x => x[0]);
            quizzes.push({
                id: "best-driver",
                tag: "Twój faworyt",
                question: "Który kierowca przyniósł Ci najwięcej punktów w całym sezonie?",
                subtitle: "Kierowca, na którym zarobiłeś najwięcej punktów",
                options: ordered.map(([slug]) => ({
                    id: slug,
                    label: dName(slug),
                    meta: driverMap.get(slug)?.teamName ?? "Kierowca F1",
                })),
                correctId: bestD[0],
                reveal: `${dName(bestD[0])} — typy na niego dały Ci łącznie ${bestD[1]} pkt!`,
            });
        }
    } else if (diffs.length >= 3 && underrated && underrated.diff > 0) {
        const sortedDiffs = [...diffs].sort((a, b) => b.diff - a.diff);
        const picks = [sortedDiffs[0], sortedDiffs[Math.floor(sortedDiffs.length / 2)], sortedDiffs[sortedDiffs.length - 1]];
        const ordered = shuffleDeterministic(picks, 41, x => x.d);
        quizzes.push({
            id: "underrated-driver",
            tag: "Czarny koń",
            question: "Którego kierowcę cała grupa najbardziej nie doceniała?",
            subtitle: "Kończył wyścigi znacznie wyżej, niż obstawialiśmy",
            options: ordered.map(x => ({
                id: x.d,
                label: dName(x.d),
                meta: driverMap.get(x.d)?.teamName ?? "Kierowca F1",
            })),
            correctId: picks[0].d,
            reveal: `${dName(picks[0].d)} finiszował średnio o ${picks[0].diff} poz. wyżej niż typowała grupa!`,
        });
    }

    // Q4: Crowd P1 favourite
    if (topP1Picks.length >= 3 && topP1Picks[0].count > topP1Picks[1].count) {
        const winner = topP1Picks[0];
        const ordered = shuffleDeterministic(topP1Picks.slice(0, 3), 53, p => p.driver);
        quizzes.push({
            id: "crowd-p1",
            tag: "Faworyt tłumu",
            question: "Na kogo nasza grupa stawiała najczęściej jako zwycięzcę P1?",
            subtitle: "Najpopularniejszy kandydat do najwyższego stopnia podium",
            options: ordered.map(p => ({
                id: p.driver,
                label: p.driver,
                meta: "Typ na P1",
            })),
            correctId: winner.driver,
            reveal: `${winner.driver} zebrał ${winner.count} typów na P1 (${winner.percent}% wszystkich głosów grupy).`,
        });
    }

    // Backup Q5a: Personal nemesis driver (if fewer than 4 quizzes)
    if (quizzes.length < 4 && vm) {
        const errList = [...vm.driverErr.entries()]
            .filter(([, e]) => e.n >= 2)
            .map(([d, e]) => ({ d, avg: round1(e.sum / e.n) }))
            .sort((a, b) => b.avg - a.avg);
        if (errList.length >= 3 && errList[0].avg > errList[1].avg) {
            const picks = [errList[0], errList[Math.floor(errList.length / 2)], errList[errList.length - 1]];
            const ordered = shuffleDeterministic(picks, 67, x => x.d);
            quizzes.push({
                id: "nemesis-driver",
                tag: "Twój nemezis",
                question: "Który kierowca najczęściej psuł Twoje typy?",
                subtitle: "Największe średnie odchylenie między typem a metą",
                options: ordered.map(x => ({
                    id: x.d,
                    label: dName(x.d),
                    meta: driverMap.get(x.d)?.teamName ?? "Kierowca F1",
                })),
                correctId: picks[0].d,
                reveal: `${dName(picks[0].d)} mylił Cię średnio aż o ${picks[0].avg} pozycji!`,
            });
        }
    }

    // Backup Q5b: Group sniper (who had the most perfect predictions)
    if (quizzes.length < 4 && all.length >= 3) {
        const byPerfect = [...all].sort((a, b) => b.perfects - a.perfects);
        if (byPerfect[0].perfects > byPerfect[1].perfects) {
            const picks = [byPerfect[0], byPerfect[1], byPerfect[byPerfect.length - 1]];
            const ordered = shuffleDeterministic(picks, 79, m => m.id);
            const winName = userById.get(byPerfect[0].id)?.name ?? "";
            quizzes.push({
                id: "group-sniper",
                tag: "Celne oko",
                question: "Kto z grupy zaliczył najwięcej idealnych trafień pozycji?",
                subtitle: "Trafienie kierowcy na dokładnym miejscu na mecie",
                options: ordered.map(m => ({
                    id: m.id,
                    label: userById.get(m.id)?.name ?? m.id,
                    meta: "Gracz w grupie",
                })),
                correctId: byPerfect[0].id,
                reveal: `${winName} trafił idealną pozycję aż ${byPerfect[0].perfects} razy!`,
            });
        }
    }

    const finalQuizzes = quizzes.slice(0, 4);
    const roundMeta = roundOrder.map(r => ({ round: r, label: labelOf(r) }));

    return {
        year: input.year,
        viewerId: input.viewerId,
        members: memberUsers.map(u => ({ id: u.id, name: u.name, avatar: u.avatar })),
        standings,
        seasonPredictionStandings,
        roundLabels,
        roundMeta,
        group,
        awards,
        me,
        quiz: finalQuizzes[0] ?? null,
        quizzes: finalQuizzes,
    };
}

/** Spotify-style "your listening personality" — but for F1 predictions */
function persona(m: Metrics, all: Metrics[], avgDev: number): SWPersonal["persona"] {
    const pctRank = (val: number, vals: number[]) => vals.filter(v => v < val).length / Math.max(1, vals.length - 1);
    const contr = pctRank(m.contrarian, all.map(x => x.contrarian));
    const dev = pctRank(avgDev, all.map(x => mean(x.deviations)));
    const std = pctRank(m.std, all.map(x => x.std));
    const perf = pctRank(m.perfects, all.map(x => x.perfects));

    if (m.fallbackCount > 0 && m.fallbackCount >= Math.max(2, m.raceScores.length / 3))
        return { emoji: "🛋️", title: "Kibic z kanapy", description: "Typy na sezon ustawione, a potem niech pracują same. Efektywność ponad wszystko." };
    if (perf >= 0.75 && dev <= 0.4)
        return { emoji: "🧮", title: "Inżynier danych", description: "Telemetria, statystyki, liczby. Twoje typy to czysta analityka." };
    if (contr >= 0.75)
        return { emoji: "🦄", title: "Wolny strzelec", description: "Typy pod prąd. A gdy wchodzą — wchodzą tylko u Ciebie." };
    if (contr <= 0.25)
        return { emoji: "🧭", title: "Strateg tłumu", description: "Bezpiecznie i blisko konsensusu. Mało ryzyka, solidne punkty." };
    if (std >= 0.75)
        return { emoji: "🎢", title: "Ryzykant", description: "Wszystko albo nic. Twoje weekendy to emocjonalna jazda bez trzymanki." };
    if (std <= 0.25)
        return { emoji: "🧊", title: "Zimna krew", description: "Równo, spokojnie, przewidywalnie — jak dobrze ustawiony bolid." };
    if (m.favOptimism != null && m.favOptimism >= 1)
        return { emoji: "❤️‍🔥", title: "Kibic z sercem", description: "Wiara w ulubionego kierowcę większa niż w jego własnym zespole." };
    return { emoji: "🏎️", title: "Kierowca wyścigowy", description: "Pełny sezon walki koło w koło. Ani chwili odpuszczenia." };
}
