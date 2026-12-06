"use server";

import { prisma } from "@/lib/prisma";
import { cookies } from "next/headers";
import { getSeasonStatus } from "./season";
import { computeSeasonWrapped, type SeasonWrappedData, type SWScore } from "@/lib/seasonWrapped";

const SEASON_YEAR = 2026;

const EXCLUDED_USERS = {
    isAdmin: false,
    NOT: [{ username: "testadmin" }, { name: "testadmin" }],
};

export type SeasonWrappedResult =
    | { status: "ok"; data: SeasonWrappedData; viewerIsAdmin: boolean }
    | { status: "not_finished" }
    | { status: "unauthenticated" };

export async function getSeasonWrappedData(): Promise<SeasonWrappedResult> {
    const cookieStore = await cookies();
    const viewerId = cookieStore.get("userId")?.value ?? null;
    if (!viewerId) return { status: "unauthenticated" };

    const viewer = await prisma.user.findUnique({ where: { id: viewerId }, select: { isAdmin: true } });
    const viewerIsAdmin = !!viewer?.isAdmin;

    const season = await getSeasonStatus();
    // Admins may preview the summary before closing the season
    if (!season.finished && !viewerIsAdmin) return { status: "not_finished" };

    const [users, drivers, races, scores, seasonVotes, ownVotes] = await Promise.all([
        prisma.user.findMany({
            where: EXCLUDED_USERS,
            select: {
                id: true,
                name: true,
                username: true,
                avatar: true,
                favoriteDriverId: true,
                fastestLapDriverId: true,
                mostDotdDriverId: true,
                firstRaceCollision: true,
                team: { select: { name: true } },
            },
        }),
        prisma.driver.findMany({ include: { team: { select: { name: true } } } }),
        prisma.race.findMany({
            where: { canceled: false, isTesting: false },
            orderBy: { round: "asc" },
        }),
        prisma.raceScore.findMany({
            where: { user: EXCLUDED_USERS },
            select: {
                userId: true,
                raceRound: true,
                isSprint: true,
                totalPoints: true,
                perfectPredictions: true,
                details: true,
            },
        }),
        prisma.seasonVote.findMany({
            where: { season: SEASON_YEAR, user: EXCLUDED_USERS },
            select: { userId: true, driverId: true, position: true },
        }),
        prisma.vote.findMany({
            where: { raceRound: { startsWith: "race-" }, user: EXCLUDED_USERS },
            select: { userId: true, raceRound: true },
        }),
    ]);

    const roundsByUser = new Map<string, Set<string>>();
    for (const v of ownVotes) {
        const round = v.raceRound.split("-")[1];
        const set = roundsByUser.get(v.userId) ?? new Set<string>();
        set.add(round);
        roundsByUser.set(v.userId, set);
    }

    const data = computeSeasonWrapped({
        year: SEASON_YEAR,
        viewerId,
        users: users.map(u => ({
            id: u.id,
            name: u.name || u.username,
            avatar:
                u.avatar ||
                `https://ui-avatars.com/api/?name=${encodeURIComponent(u.name || u.username || "U")}&background=E60000&color=fff&bold=true`,
            favoriteDriverId: u.favoriteDriverId,
            teamName: u.team?.name ?? null,
            fastestLapDriverId: u.fastestLapDriverId,
            mostDotdDriverId: u.mostDotdDriverId,
            firstRaceCollision: u.firstRaceCollision,
        })),
        drivers: drivers.map(d => ({ slug: d.slug, name: d.name, teamName: d.team.name, color: d.color })),
        races: races.map(r => ({
            round: r.round,
            name: r.name,
            location: r.location,
            completed: r.completed,
            results: r.results,
            hasSprint: r.hasSprint,
            sprintCompleted: r.sprintCompleted,
            sprintResults: r.sprintResults,
            actualDotd: r.actualDotd,
            actualFastestLap: r.actualFastestLap,
            actualStartCollision: r.actualStartCollision,
        })),
        scores: scores as unknown as SWScore[],
        seasonVotes,
        ownVoteRounds: Object.fromEntries([...roundsByUser].map(([id, set]) => [id, set.size])),
        totalVotesCast: ownVotes.length,
    });

    return { status: "ok", data, viewerIsAdmin };
}
