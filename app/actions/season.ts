"use server";

import { prisma } from "@/lib/prisma";
import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";

const CURRENT_SEASON_YEAR = 2026;

async function requireAdmin() {
    const cookieStore = await cookies();
    const userId = cookieStore.get("userId")?.value;
    if (!userId) throw new Error("Nie zalogowano");

    const user = await prisma.user.findUnique({
        where: { id: userId },
        select: { isAdmin: true },
    });

    if (!user?.isAdmin) throw new Error("Brak uprawnień administratora");
    return true;
}

export type SeasonStatus = {
    year: number;
    finished: boolean;
    finishedAt: Date | null;
    /** Races (and sprints) that still need to be finished before the season can be closed */
    pendingRaces: { round: number; name: string; sprintPending: boolean; racePending: boolean }[];
    canFinish: boolean;
};

export async function getSeasonStatus(): Promise<SeasonStatus> {
    let finishedAt: Date | null = null;
    try {
        const season = await prisma.season.findUnique({ where: { year: CURRENT_SEASON_YEAR } });
        finishedAt = season?.finishedAt ?? null;
    } catch {
        // Table may not exist yet (schema not pushed) — treat as not finished
    }

    const races = await prisma.race.findMany({
        where: { canceled: false, isTesting: false },
        orderBy: { round: "asc" },
        select: { round: true, name: true, completed: true, hasSprint: true, sprintCompleted: true },
    });

    const pendingRaces = races
        .filter(r => !r.completed || (r.hasSprint && !r.sprintCompleted))
        .map(r => ({
            round: r.round,
            name: r.name,
            racePending: !r.completed,
            sprintPending: r.hasSprint && !r.sprintCompleted,
        }));

    return {
        year: CURRENT_SEASON_YEAR,
        finished: !!finishedAt,
        finishedAt,
        pendingRaces,
        canFinish: races.length > 0 && pendingRaces.length === 0,
    };
}

export async function finishSeason(force = false) {
    await requireAdmin();

    const status = await getSeasonStatus();
    if (!status.canFinish && !force) {
        return {
            error: `Nie wszystkie wyścigi są zakończone (${status.pendingRaces.map(r => r.name).join(", ")})`,
        };
    }

    try {
        await prisma.season.upsert({
            where: { year: CURRENT_SEASON_YEAR },
            update: { finishedAt: new Date() },
            create: { year: CURRENT_SEASON_YEAR, finishedAt: new Date() },
        });
    } catch (e: unknown) {
        return {
            error:
                "Nie udało się zapisać końca sezonu. Czy schemat bazy jest zaktualizowany (npx prisma db push)? " +
                (e instanceof Error ? e.message : String(e)),
        };
    }

    revalidatePath("/", "layout");
    return { success: true };
}

export async function reopenSeason() {
    await requireAdmin();
    try {
        await prisma.season.upsert({
            where: { year: CURRENT_SEASON_YEAR },
            update: { finishedAt: null },
            create: { year: CURRENT_SEASON_YEAR, finishedAt: null },
        });
    } catch (e: unknown) {
        return { error: e instanceof Error ? e.message : String(e) };
    }
    revalidatePath("/", "layout");
    return { success: true };
}
