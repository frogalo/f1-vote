"use client";

import { useAuth } from "@/app/providers/AuthProvider";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { getTeamLogo, normalizeCountryCode } from "@/lib/data";
import { getTeams, getDrivers, addDriver, updateDriver, deleteDriver, getAllUsersWithVotes, deleteUser, getUserDetails, toggleDriverStatus, toggleUserSeasonUnlock, generatePasswordResetLink } from "@/app/actions/admin";
import { getRaces, addRace, updateRace, deleteRace, seedRaces, toggleRaceCanceled } from "@/app/actions/races";
import { toast } from "sonner";
import { Plus, Trash2, Edit3, X, Shield, ChevronDown, Trophy, Flag, LogOut, CheckCircle2, Unlock, Lock, KeyRound, Copy } from "lucide-react";
import { logoutUser } from "@/app/actions/auth";
import { clsx } from "clsx";
import ReactCountryFlag from "react-country-flag";
import FinishRaceModal from "./FinishRaceModal";
import { getSeasonStatus, finishSeason, reopenSeason, type SeasonStatus } from "@/app/actions/season";
import Link from "next/link";

// Warsaw timezone formatter
const WARSAW_TZ = "Europe/Warsaw";
function formatWarsawDate(date: string | Date): string {
    return new Date(date).toLocaleDateString("pl-PL", {
        timeZone: WARSAW_TZ,
        day: "2-digit",
        month: "short",
        year: "numeric",
    });
}
function formatWarsawTime(date: string | Date): string {
    return new Date(date).toLocaleTimeString("pl-PL", {
        timeZone: WARSAW_TZ,
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
    });
}
function formatWarsawDateTime(date: string | Date): string {
    return `${formatWarsawDate(date)} ${formatWarsawTime(date)}`;
}
/** Convert a Date to DD/MM/YYYY HH:MM in Warsaw timezone */
function toWarsawDisplayDate(date: string | Date): string {
    const d = new Date(date);
    const opts: Intl.DateTimeFormatOptions = {
        timeZone: WARSAW_TZ,
        year: "numeric", month: "2-digit", day: "2-digit",
        hour: "2-digit", minute: "2-digit", hour12: false,
    };
    const parts = new Intl.DateTimeFormat("en-CA", opts).formatToParts(d);
    const get = (t: string) => parts.find(p => p.type === t)?.value || "";
    return `${get("day")}/${get("month")}/${get("year")} ${get("hour")}:${get("minute")}`;
}
/** Parse DD/MM/YYYY HH:MM → YYYY-MM-DDTHH:MM for server */
function polishDateToFormValue(str: string): string {
    // "23/05/2026 18:00" → "2026-05-23T18:00"
    const match = str.trim().match(/^(\d{2})\/(\d{2})\/(\d{4})\s+(\d{2}):(\d{2})$/);
    if (!match) return str;
    const [, dd, mm, yyyy, hh, min] = match;
    return `${yyyy}-${mm}-${dd}T${hh}:${min}`;
}


type Team = {
    id: string;
    name: string;
    color: string | null;
    drivers: { slug: string; name: string; number: number; country: string | null; color: string | null }[];
};

type DriverRow = {
    slug: string;
    name: string;
    number: number;
    country: string | null;
    color: string | null;
    active: boolean;
    activeSeason: boolean;
    teamId: string;
    team: { name: string };
};

type UserRow = {
    id: string;
    name: string | null;
    username: string;
    isAdmin: boolean;
    team: string;
    votesCount: number;
    seasonVotesCount: number;
    unlockedSeason: boolean;
    createdAt: Date;
};

type UserDetails = {
    id: string;
    name: string | null;
    username: string;
    unlockedSeason: boolean;
    seasonVotes: { position: number; driver: string; team: string }[];
    raceVotes: { raceRound: string; driver: string; createdAt: Date }[];
    stats?: {
        totalPoints: number;
        perfectPredictions: number;
        racesCount: number;
    }
};

type Race = {
    id: string;
    round: number;
    name: string;
    location: string;
    date: string | Date; // Can be string depending on serialization/parsing
    trackImage: string | null;
    country: string | null;
    circuitId: string | null;
    completed?: boolean;
    canceled?: boolean;
    results?: string[];
    hasSprint?: boolean;
    sprintDate?: string | Date;
    sprintCompleted?: boolean;
    sprintResults?: string[];
};

export default function AdminPage() {
    const { user, loading } = useAuth();
    const router = useRouter();
    
    // Data
    const [teams, setTeams] = useState<Team[]>([]);
    const [drivers, setDrivers] = useState<DriverRow[]>([]);
    const [users, setUsers] = useState<UserRow[]>([]);
    const [races, setRaces] = useState<Race[]>([]);
    
    // UI State
    const [activeTab, setActiveTab] = useState<"drivers" | "users" | "races">("drivers");
    const [showForm, setShowForm] = useState(false);
    const [editingSlug, setEditingSlug] = useState<string | null>(null);
    const [formLoading, setFormLoading] = useState(false);
    const [dataLoading, setDataLoading] = useState(true);

    // Form state (Drivers)
    const [formSlug, setFormSlug] = useState("");
    const [formName, setFormName] = useState("");
    const [formNumber, setFormNumber] = useState("");
    const [formCountry, setFormCountry] = useState("");
    const [formTeamId, setFormTeamId] = useState("");
    const [formColor, setFormColor] = useState("");
    const [formActive, setFormActive] = useState(true);
    const [formActiveSeason, setFormActiveSeason] = useState(true);

    // Form state (Races)
    const [formRaceId, setFormRaceId] = useState<string | null>(null);
    const [formRaceRound, setFormRaceRound] = useState("");
    const [formRaceName, setFormRaceName] = useState("");
    const [formRaceLocation, setFormRaceLocation] = useState("");
    const [formRaceDate, setFormRaceDate] = useState("");
    const [formRaceTrackImage, setFormRaceTrackImage] = useState("");
    const [formRaceCountry, setFormRaceCountry] = useState("");
    const [formRaceHasSprint, setFormRaceHasSprint] = useState(false);
    const [formRaceSprintDate, setFormRaceSprintDate] = useState("");

    // User details state
    const [selectedUser, setSelectedUser] = useState<UserDetails | null>(null);
    const [detailsLoading, setDetailsLoading] = useState(false);
    const [finishingRace, setFinishingRace] = useState<Race | null>(null);
    const [seasonStatus, setSeasonStatus] = useState<SeasonStatus | null>(null);
    const [seasonBusy, setSeasonBusy] = useState(false);
    const [resetLink, setResetLink] = useState<string | null>(null);
    const [generatingLink, setGeneratingLink] = useState(false);

    useEffect(() => {
        if (!loading && (!user || !user.isAdmin)) {
            router.replace("/calendar");
        }
    }, [user, loading, router]);

    useEffect(() => {
        if (user?.isAdmin) {
            loadData();
        }
    }, [user]);

    async function loadSeasonStatus() {
        try {
            const status = await getSeasonStatus();
            setSeasonStatus(status);
            return status;
        } catch {
            return null;
        }
    }

    async function handleRaceFinished() {
        setFinishingRace(null);
        await loadData();
        const status = await loadSeasonStatus();
        if (status?.canFinish && !status.finished) {
            setActiveTab("races");
            toast.success("To był ostatni wyścig sezonu! Możesz teraz zakończyć sezon.", { duration: 8000 });
            setTimeout(() => document.getElementById("season-card")?.scrollIntoView({ behavior: "smooth", block: "center" }), 300);
        }
    }

    async function handleFinishSeason() {
        if (!seasonStatus) return;
        const force = !seasonStatus.canFinish;
        const msg = force
            ? `Nie wszystkie wyścigi są zakończone (${seasonStatus.pendingRaces.length}). Mimo to zakończyć sezon ${seasonStatus.year} i udostępnić podsumowanie wszystkim graczom?`
            : `Zakończyć sezon ${seasonStatus.year}? Podsumowanie sezonu stanie się dostępne dla wszystkich graczy.`;
        if (!confirm(msg)) return;
        setSeasonBusy(true);
        try {
            const res = await finishSeason(force);
            if (res.error) toast.error(res.error);
            else toast.success("Sezon zakończony! Podsumowanie jest już dostępne dla wszystkich 🏁");
            await loadSeasonStatus();
        } catch (e: unknown) {
            toast.error(e instanceof Error ? e.message : "Błąd zakończenia sezonu");
        } finally {
            setSeasonBusy(false);
        }
    }

    async function handleReopenSeason() {
        if (!confirm("Cofnąć zakończenie sezonu? Podsumowanie zniknie dla graczy.")) return;
        setSeasonBusy(true);
        try {
            const res = await reopenSeason();
            if (res.error) toast.error(res.error);
            else toast.success("Sezon ponownie otwarty");
            await loadSeasonStatus();
        } finally {
            setSeasonBusy(false);
        }
    }

    async function loadData() {
        loadSeasonStatus();
        setDataLoading(true);
        try {
            const [teamsData, driversData, usersData, racesData] = await Promise.all([
                getTeams(), 
                getDrivers(),
                getAllUsersWithVotes(),
                getRaces()
            ]);
            setTeams(teamsData as Team[]);
            setDrivers(driversData as DriverRow[]);
            setUsers(usersData as UserRow[]);
            setRaces(racesData as unknown as Race[]);
        } catch {
            toast.error("Nie udało się załadować danych");
        } finally {
            setDataLoading(false);
        }
    }

    function resetForm() {
        // Driver form reset
        setFormSlug("");
        setFormName("");
        setFormNumber("");
        setFormCountry("");
        setFormTeamId("");
        setFormColor("");
        setFormActive(true);
        setEditingSlug(null);
        
        // Race form reset
        setFormRaceId(null);
        setFormRaceRound("");
        setFormRaceName("");
        setFormRaceLocation("");
        setFormRaceDate("");
        setFormRaceTrackImage("");
        setFormRaceCountry("");
        setFormRaceHasSprint(false);
        setFormRaceSprintDate("");

        setShowForm(false);
    }

    function openEditForm(driver: DriverRow) {
        setFormSlug(driver.slug);
        setFormName(driver.name);
        setFormNumber(String(driver.number));
        setFormCountry(driver.country || "");
        setFormTeamId(driver.teamId);
        setFormColor(driver.color || "");
        setFormActive(driver.active ?? true);
        setFormActiveSeason(driver.activeSeason ?? true);
        setEditingSlug(driver.slug);
        setShowForm(true);
    }

    async function handleToggleStatus(slug: string, field: "active" | "activeSeason", currentValue: boolean) {
        try {
            const result = await toggleDriverStatus(slug, field, !currentValue);
            if (result.success) {
                setDrivers(prev => prev.map(d => d.slug === slug ? { ...d, [field]: !currentValue } : d));
                toast.success(field === "active" ? (!currentValue ? "Aktywny w wyścigach" : "Nieaktywny w wyścigach") : (!currentValue ? "Aktywny w sezonie" : "Nieaktywny w sezonie"));
            }
        } catch {
            toast.error("Błąd zmiany statusu");
        }
    }

    function openRaceForm(race?: Race) {
        resetForm();
        if (race) {
            setFormRaceId(race.id);
            setFormRaceRound(String(race.round));
            setFormRaceName(race.name);
            setFormRaceLocation(race.location);
            setFormRaceDate(toWarsawDisplayDate(race.date));
            setFormRaceTrackImage(race.trackImage || "");
            setFormRaceCountry(race.country || "");
            setFormRaceHasSprint(race.hasSprint || false);
            setFormRaceSprintDate(race.sprintDate ? toWarsawDisplayDate(race.sprintDate) : "");
        }
        setShowForm(true);
    }

    async function handleRaceSubmit(e: React.FormEvent) {
        e.preventDefault();
        setFormLoading(true);

        try {
            const formData = new FormData();
            formData.append("round", formRaceRound);
            formData.append("name", formRaceName);
            formData.append("location", formRaceLocation);
            formData.append("date", polishDateToFormValue(formRaceDate));
            formData.append("trackImage", formRaceTrackImage);
            formData.append("country", formRaceCountry);
            formData.append("hasSprint", String(formRaceHasSprint));
            if (formRaceHasSprint && formRaceSprintDate) {
                formData.append("sprintDate", polishDateToFormValue(formRaceSprintDate));
            }

            let result;
            if (formRaceId) {
                formData.append("id", formRaceId);
                result = await updateRace(formData);
            } else {
                result = await addRace(formData);
            }

            if (result.error) {
                toast.error(result.error);
                return;
            }

            toast.success(formRaceId ? "Wyścig zaktualizowany" : "Wyścig dodany");
            resetForm();
            await loadData();
        } catch (e: unknown) {
            toast.error((e instanceof Error ? e.message : String(e)) || "Błąd zapisu");
        } finally {
            setFormLoading(false);
        }
    }

    async function handleDeleteRace(id: string, name: string) {
        if (!confirm(`Usunąć wyścig ${name}?`)) return;
        try {
            const result = await deleteRace(id);
            if (result.success) {
                toast.success("Usunięto wyścig");
                await loadData();
            } else {
                toast.error(result.error);
            }
        } catch {
            toast.error("Błąd usuwania");
        }
    }

    async function handleToggleCanceled(id: string, name: string, isCanceled: boolean) {
        if (!confirm(`${isCanceled ? "Przywrócić" : "Zmienić status na anulowany dla"} wyścigu ${name}?`)) return;
        try {
            const result = await toggleRaceCanceled(id, !isCanceled);
            if (result.success) {
                toast.success(!isCanceled ? "Wyścig anulowany" : "Wyścig przywrócony");
                await loadData();
            } else {
                toast.error(result.error);
            }
        } catch {
            toast.error("Błąd zmiany statusu");
        }
    }

    async function handleSeedRaces() {
        if (!confirm("Zaimportować wyścigi z pliku data.ts? To może nadpisać istniejące.")) return;
        setFormLoading(true);
        try {
            const result = await seedRaces();
            if (result.success) {
                toast.success("Zaimportowano wyścigi");
                await loadData();
            } else {
                toast.error(result.error);
            }
        } finally {
            setFormLoading(false);
        }
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setFormLoading(true);

        try {
            const formData = new FormData();
            formData.append("slug", formSlug);
            formData.append("name", formName);
            formData.append("number", formNumber);
            formData.append("country", formCountry);
            formData.append("teamId", formTeamId);
            formData.append("color", formColor);
            formData.append("active", String(formActive));
            formData.append("activeSeason", String(formActiveSeason));

            let result;
            if (editingSlug) {
                result = await updateDriver(formData);
            } else {
                result = await addDriver(formData);
            }

            if (result.error) {
                toast.error(result.error);
                return;
            }

            toast.success(editingSlug ? "Kierowca zaktualizowany!" : "Kierowca dodany!");
            resetForm();
            await loadData();
        } catch {
            toast.error("Wystąpił błąd");
        } finally {
            setFormLoading(false);
        }
    }

    async function handleDelete(slug: string, name: string) {
        if (!confirm(`Usunąć kierowcę ${name}? Wszystkie powiązane głosy zostaną usunięte.`)) return;

        try {
            const result = await deleteDriver(slug);
            if (result.success) {
                toast.success(`Usunięto ${name}`);
                await loadData();
            }
        } catch {
            toast.error("Nie udało się usunąć");
        }
    }

    async function handleUserClick(userId: string) {
        setDetailsLoading(true);
        setSelectedUser(null);
        setResetLink(null);
        // Show modal immediately/loading state
        setShowForm(false); // Close other forms if open
        
        // We need to set some state to show modal, maybe reuse showForm or a new one?
        // Using selectedUser !== null as trigger for modal.
        // But we need to load first. 
        // Let's rely on detailsLoading to show a spinner in modal if we open it immediately?
        // Or just wait. Let's wait.
        
        try {
            const result = await getUserDetails(userId);
            if (result.error) {
                toast.error(result.error);
            } else {
                setSelectedUser(result.user as UserDetails);
            }
        } catch {
            toast.error("Błąd pobierania szczegółów");
        } finally {
            setDetailsLoading(false);
        }
    }

    async function handleGenerateResetLink(userId: string) {
        setGeneratingLink(true);
        try {
            const result = await generatePasswordResetLink(userId);
            if (result.error) {
                toast.error(result.error);
            } else {
                setResetLink(window.location.origin + result.link);
                toast.success("Wygenerowano link resetujący hasło");
            }
        } catch {
            toast.error("Błąd generowania linku");
        } finally {
            setGeneratingLink(false);
        }
    }

    async function handleToggleSeasonUnlock(userId: string, unlocked: boolean) {
        try {
            const result = await toggleUserSeasonUnlock(userId, unlocked);
            if (result.success) {
                setUsers(prev => prev.map(u => u.id === userId ? { ...u, unlockedSeason: unlocked } : u));
                if (selectedUser?.id === userId) {
                    setSelectedUser(prev => prev ? { ...prev, unlockedSeason: unlocked } : null);
                }
                toast.success(unlocked ? "Głosowanie sezonowe odblokowane dla użytkownika" : "Głosowanie sezonowe zablokowane dla użytkownika");
            } else {
                toast.error(result.error);
            }
        } catch {
            toast.error("Błąd zmiany statusu");
        }
    }

    async function handleDeleteUser(userId: string, username: string, e: React.MouseEvent) {
         e.stopPropagation();
         if (!confirm(`Usunąć użytkownika @${username}? Ta operacja jest nieodwracalna.`)) return;
         try {
             const result = await deleteUser(userId);
             if (result.success) {
                 toast.success(`Usunięto użytkownika @${username}`);
                 await loadData();
                 if (selectedUser?.id === userId) setSelectedUser(null);
             } else {
                 toast.error(result.error);
             }
         } catch {
             toast.error("Błąd usuwania");
         }
    }

    if (loading || !user?.isAdmin) {
        return (
            <div className="flex items-center justify-center h-[50vh]">
                <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-[#E60000]"></div>
            </div>
        );
    }

    return (
        <div className="pb-32 pt-8 px-4 max-w-5xl mx-auto">
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                    <div className="bg-[#E60000] p-2.5 rounded-xl">
                        <Shield className="w-6 h-6 text-white" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-black text-white uppercase tracking-tighter">
                            Panel <span className="text-[#E60000]">Admina</span>
                        </h1>
                        <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">
                            Zarządzanie
                        </p>
                    </div>
                </div>
                <button 
                    onClick={() => logoutUser()}
                    className="p-3 bg-[#1C1C1E] hover:bg-red-900/20 border border-white/10 hover:border-red-900/40 rounded-xl transition-all group"
                    title="Wyloguj się"
                >
                    <LogOut className="w-5 h-5 text-gray-500 group-hover:text-[#E60000] transition-colors" />
                </button>
            </div>

            {/* Stats cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
                <div className="bg-[#1C1C1E] border border-white/5 rounded-2xl p-5">
                    <div className="text-gray-500 text-[10px] uppercase font-bold tracking-widest mb-1">Kierowcy</div>
                    <div className="text-3xl font-black text-white">{drivers.length}</div>
                </div>
                <div className="bg-[#1C1C1E] border border-white/5 rounded-2xl p-5">
                    <div className="text-gray-500 text-[10px] uppercase font-bold tracking-widest mb-1">Użytkownicy</div>
                    <div className="text-3xl font-black text-white">{users.length}</div>
                </div>
                <div className="bg-[#1C1C1E] border border-white/5 rounded-2xl p-5">
                    <div className="text-gray-500 text-[10px] uppercase font-bold tracking-widest mb-1">Wyścigi</div>
                    <div className="text-3xl font-black text-white">
                        {races.filter(r => r.completed).length}
                        <span className="text-base text-gray-500 font-bold">/{races.length}</span>
                    </div>
                </div>
                <div className="bg-[#1C1C1E] border border-white/5 rounded-2xl p-5">
                    <div className="text-gray-500 text-[10px] uppercase font-bold tracking-widest mb-1">Głosy</div>
                    <div className="text-3xl font-black text-white">
                        {users.reduce((acc, u) => acc + u.votesCount + u.seasonVotesCount, 0)}
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <div className="flex p-1 bg-[#1C1C1E] rounded-xl mb-6 border border-white/5 w-full md:w-auto self-start inline-flex">
                <button
                    onClick={() => setActiveTab("drivers")}
                    className={clsx(
                        "flex-1 md:flex-none px-6 py-2 rounded-lg text-sm font-bold transition-all",
                        activeTab === "drivers" ? "bg-[#2C2C2E] text-white shadow" : "text-gray-500 hover:text-gray-300"
                    )}
                >
                    Kierowcy
                </button>
                <button
                    onClick={() => setActiveTab("users")}
                    className={clsx(
                        "flex-1 md:flex-none px-6 py-2 rounded-lg text-sm font-bold transition-all",
                        activeTab === "users" ? "bg-[#2C2C2E] text-white shadow" : "text-gray-500 hover:text-gray-300"
                    )}
                >
                    Użytkownicy
                </button>
                <button
                    onClick={() => setActiveTab("races")}
                    className={clsx(
                        "flex-1 md:flex-none px-6 py-2 rounded-lg text-sm font-bold transition-all",
                        activeTab === "races" ? "bg-[#2C2C2E] text-white shadow" : "text-gray-500 hover:text-gray-300"
                    )}
                >
                    Wyścigi
                </button>
            </div>

            {/* Content Content - Drivers */}
            {activeTab === "drivers" && (
                <>
                    <button
                        onClick={() => { resetForm(); setShowForm(true); }}
                        className="w-full flex items-center justify-center gap-3 p-4 bg-[#E60000] hover:bg-red-700 rounded-2xl font-black uppercase tracking-wider text-white transition-all active:scale-[0.98] mb-8 shadow-lg shadow-red-900/20"
                    >
                        <Plus className="w-5 h-5" />
                        Dodaj Kierowcę
                    </button>

                    {showForm && (
                        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[70] flex items-center justify-center p-4">
                            <div className="bg-[#1C1C1E] border border-white/10 rounded-3xl p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
                                <div className="flex items-center justify-between mb-6">
                                    <h2 className="text-xl font-black text-white uppercase tracking-tight">
                                        {editingSlug ? "Edytuj" : "Nowy"} <span className="text-[#E60000]">Kierowca</span>
                                    </h2>
                                    <button onClick={resetForm} className="p-2 hover:bg-white/10 rounded-xl transition-colors">
                                        <X className="w-5 h-5 text-gray-400" />
                                    </button>
                                </div>

                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <div>
                                        <label className="text-[10px] uppercase font-bold text-gray-500 tracking-widest mb-1 block">
                                            Slug (ID) *
                                        </label>
                                        <input
                                            type="text"
                                            value={formSlug}
                                            onChange={(e) => setFormSlug(e.target.value.toLowerCase())}
                                            disabled={!!editingSlug}
                                            placeholder="np. ver"
                                            className="w-full bg-[#2C2C2E] border border-white/10 p-3 rounded-xl text-white placeholder-gray-600 font-medium focus:border-[#E60000] outline-none transition-colors disabled:opacity-50"
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label className="text-[10px] uppercase font-bold text-gray-500 tracking-widest mb-1 block">
                                            Imię i nazwisko *
                                        </label>
                                        <input
                                            type="text"
                                            value={formName}
                                            onChange={(e) => setFormName(e.target.value)}
                                            placeholder="Max Verstappen"
                                            className="w-full bg-[#2C2C2E] border border-white/10 p-3 rounded-xl text-white placeholder-gray-600 font-medium focus:border-[#E60000] outline-none transition-colors"
                                            required
                                        />
                                    </div>

                                    <div className="grid grid-cols-2 gap-3">
                                        <div>
                                            <label className="text-[10px] uppercase font-bold text-gray-500 tracking-widest mb-1 block">
                                                Numer *
                                            </label>
                                            <input
                                                type="number"
                                                value={formNumber}
                                                onChange={(e) => setFormNumber(e.target.value)}
                                                placeholder="1"
                                                className="w-full bg-[#2C2C2E] border border-white/10 p-3 rounded-xl text-white placeholder-gray-600 font-medium focus:border-[#E60000] outline-none transition-colors"
                                                required
                                            />
                                        </div>
                                        <div>
                                            <label className="text-[10px] uppercase font-bold text-gray-500 tracking-widest mb-1 block">
                                                Kraj
                                            </label>
                                            <input
                                                type="text"
                                                value={formCountry}
                                                onChange={(e) => setFormCountry(e.target.value)}
                                                placeholder="🇳🇱"
                                                className="w-full bg-[#2C2C2E] border border-white/10 p-3 rounded-xl text-white placeholder-gray-600 font-medium focus:border-[#E60000] outline-none transition-colors"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="text-[10px] uppercase font-bold text-gray-500 tracking-widest mb-1 block">
                                            Zespół *
                                        </label>
                                        <div className="relative">
                                            <select
                                                value={formTeamId}
                                                onChange={(e) => setFormTeamId(e.target.value)}
                                                className="w-full bg-[#2C2C2E] border border-white/10 p-3 rounded-xl text-white font-medium focus:border-[#E60000] outline-none transition-colors appearance-none pr-10"
                                                required
                                            >
                                                <option value="" disabled>Wybierz zespół</option>
                                                {teams.map(t => (
                                                    <option key={t.id} value={t.id}>{t.name}</option>
                                                ))}
                                            </select>
                                            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="text-[10px] uppercase font-bold text-gray-500 tracking-widest mb-1 block">
                                            Kolor (klasy CSS)
                                        </label>
                                        <input
                                            type="text"
                                            value={formColor}
                                            onChange={(e) => setFormColor(e.target.value)}
                                            placeholder="bg-blue-900 border-red-600"
                                            className="w-full bg-[#2C2C2E] border border-white/10 p-3 rounded-xl text-white placeholder-gray-600 font-medium focus:border-[#E60000] outline-none transition-colors"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <div className="flex items-center gap-3 bg-[#2C2C2E] border border-white/10 p-3 rounded-xl">
                                            <input
                                                type="checkbox"
                                                id="activeCheck"
                                                checked={formActive}
                                                onChange={(e) => setFormActive(e.target.checked)}
                                                className="w-5 h-5 accent-[#E60000] rounded focus:ring-0 cursor-pointer"
                                            />
                                            <div className="flex-1">
                                                <label htmlFor="activeCheck" className="text-white font-bold text-sm cursor-pointer select-none block">
                                                    🏁 Aktywny w wyścigach
                                                </label>
                                                <span className="text-gray-500 text-[10px]">Widoczny na stronie głosowania /race/x</span>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3 bg-[#2C2C2E] border border-white/10 p-3 rounded-xl">
                                            <input
                                                type="checkbox"
                                                id="activeSeasonCheck"
                                                checked={formActiveSeason}
                                                onChange={(e) => setFormActiveSeason(e.target.checked)}
                                                className="w-5 h-5 accent-[#E60000] rounded focus:ring-0 cursor-pointer"
                                            />
                                            <div className="flex-1">
                                                <label htmlFor="activeSeasonCheck" className="text-white font-bold text-sm cursor-pointer select-none block">
                                                    🏆 Aktywny w sezonie
                                                </label>
                                                <span className="text-gray-500 text-[10px]">Widoczny na stronie głosowania /season</span>
                                            </div>
                                        </div>
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={formLoading}
                                        className={clsx(
                                            "w-full bg-[#E60000] text-white p-4 rounded-xl font-black uppercase tracking-wider text-lg shadow-lg shadow-red-900/20 active:scale-95 transition-all mt-2",
                                            formLoading && "opacity-50 cursor-not-allowed"
                                        )}
                                    >
                                        {formLoading
                                            ? "Zapisywanie..."
                                            : editingSlug
                                                ? "Zapisz zmiany"
                                                : "Dodaj kierowcę"}
                                    </button>
                                </form>
                            </div>
                        </div>
                    )}

                    {dataLoading ? (
                        <div className="flex items-center justify-center h-32">
                            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-[#E60000]"></div>
                        </div>
                    ) : (
                        <div className="space-y-6">
                            {teams.map(team => {
                                const teamDrivers = drivers.filter(d => d.teamId === team.id);
                                if (teamDrivers.length === 0) return null;

                                return (
                                    <div key={team.id} className="bg-[#1C1C1E] border border-white/5 rounded-2xl overflow-hidden">
                                        <div className="flex items-center gap-3 px-5 py-4 border-b border-white/5">
                                            <div className="w-8 h-8 flex items-center justify-center bg-white/5 rounded-lg p-1">
                                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                                <img src={getTeamLogo(team.name)} alt={team.name} className="w-full h-full object-contain" />
                                            </div>
                                            <h3 className="font-black text-white uppercase tracking-tight text-sm">{team.name}</h3>
                                            <span className="text-gray-600 text-xs font-bold ml-auto">{teamDrivers.length} kierowców</span>
                                        </div>

                                        <div className="divide-y divide-white/5">
                                            {teamDrivers.map(driver => (
                                                <div
                                                    key={driver.slug}
                                                    className="flex flex-col sm:flex-row sm:items-center justify-between px-5 py-4 hover:bg-white/[0.02] transition-colors gap-4"
                                                >
                                                    <div className="flex items-center gap-4">
                                                        <div className="w-10 h-10 rounded-xl bg-[#2C2C2E] flex items-center justify-center font-black text-sm text-white">
                                                            {driver.number}
                                                        </div>
                                                        <div>
                                                            <div className="font-bold text-white text-sm">{driver.name}</div>
                                                            <div className="text-gray-500 text-xs font-medium flex items-center gap-2 flex-wrap">
                                                                {driver.country && (
                                                                    <ReactCountryFlag 
                                                                        countryCode={normalizeCountryCode(driver.country)} 
                                                                        svg 
                                                                        style={{ width: "1.2em", height: "1.2em", borderRadius: "50%", objectFit: "cover" }} 
                                                                        aria-label={driver.country} 
                                                                    />
                                                                )}
                                                                <span>{driver.slug}</span>
                                                                {/* Race status toggle */}
                                                                <button
                                                                    onClick={(e) => { e.stopPropagation(); handleToggleStatus(driver.slug, "active", driver.active); }}
                                                                    title={driver.active ? "Kliknij aby dezaktywować w wyścigach" : "Kliknij aby aktywować w wyścigach"}
                                                                    className={clsx(
                                                                        "text-[9px] px-1.5 py-0.5 rounded uppercase font-bold tracking-wider border transition-colors cursor-pointer",
                                                                        driver.active
                                                                            ? "bg-blue-900/30 text-blue-300 border-blue-500/30 hover:bg-red-900/40 hover:text-red-300 hover:border-red-500/20"
                                                                            : "bg-red-900/40 text-red-300 border-red-500/20 hover:bg-blue-900/30 hover:text-blue-300 hover:border-blue-500/30"
                                                                    )}
                                                                >
                                                                    🏁 {driver.active ? "Wyścig ✓" : "Wyścig ✗"}
                                                                </button>
                                                                {/* Season status toggle */}
                                                                <button
                                                                    onClick={(e) => { e.stopPropagation(); handleToggleStatus(driver.slug, "activeSeason", driver.activeSeason); }}
                                                                    title={driver.activeSeason ? "Kliknij aby dezaktywować w sezonie" : "Kliknij aby aktywować w sezonie"}
                                                                    className={clsx(
                                                                        "text-[9px] px-1.5 py-0.5 rounded uppercase font-bold tracking-wider border transition-colors cursor-pointer",
                                                                        driver.activeSeason
                                                                            ? "bg-yellow-900/30 text-yellow-300 border-yellow-500/30 hover:bg-red-900/40 hover:text-red-300 hover:border-red-500/20"
                                                                            : "bg-red-900/40 text-red-300 border-red-500/20 hover:bg-yellow-900/30 hover:text-yellow-300 hover:border-yellow-500/30"
                                                                    )}
                                                                >
                                                                    🏆 {driver.activeSeason ? "Sezon ✓" : "Sezon ✗"}
                                                                </button>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="flex items-center gap-2 self-end sm:self-auto mt-2 sm:mt-0">
                                                        <button
                                                            onClick={() => openEditForm(driver)}
                                                            className="p-2.5 hover:bg-white/10 rounded-xl transition-colors"
                                                            title="Edytuj"
                                                        >
                                                            <Edit3 className="w-4 h-4 text-gray-400" />
                                                        </button>
                                                        <button
                                                            onClick={() => handleDelete(driver.slug, driver.name)}
                                                            className="p-2.5 hover:bg-red-900/30 rounded-xl transition-colors"
                                                            title="Usuń"
                                                        >
                                                            <Trash2 className="w-4 h-4 text-red-500" />
                                                        </button>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </>
            )}

            {activeTab === "races" && (
                <>
                     <div className="flex gap-2 mb-8">
                         <button
                            onClick={() => { resetForm(); setShowForm(true); }}
                            className="flex-1 flex items-center justify-center gap-3 p-4 bg-[#E60000] hover:bg-red-700 rounded-2xl font-black uppercase tracking-wider text-white transition-all active:scale-[0.98] shadow-lg shadow-red-900/20"
                        >
                            <Plus className="w-5 h-5" />
                            Dodaj Wyścig
                        </button>
                        {races.length === 0 && (
                            <button
                                onClick={handleSeedRaces}
                                className="px-6 bg-[#2C2C2E] hover:bg-white/10 border border-white/10 rounded-2xl font-bold uppercase text-white transition-all"
                            >
                                Importuj Domyślne
                            </button>
                        )}
                     </div>

                    {/* Season close / summary */}
                    {seasonStatus && (
                        <div
                            id="season-card"
                            className={clsx(
                                "mb-8 rounded-3xl border p-5",
                                seasonStatus.finished
                                    ? "border-green-500/30 bg-green-900/10"
                                    : seasonStatus.canFinish
                                        ? "border-[#E60000]/50 bg-[#E60000]/10 shadow-lg shadow-red-900/20"
                                        : "border-white/5 bg-[#1C1C1E]"
                            )}
                        >
                            <div className="flex items-start gap-4">
                                <div className="text-3xl">{seasonStatus.finished ? "🏁" : seasonStatus.canFinish ? "🏆" : "⏳"}</div>
                                <div className="flex-1 min-w-0">
                                    <div className="text-[10px] font-black uppercase tracking-[0.25em] text-gray-500">Sezon {seasonStatus.year}</div>
                                    <div className="text-lg font-black text-white">
                                        {seasonStatus.finished
                                            ? "Sezon zakończony — podsumowanie dostępne dla graczy"
                                            : seasonStatus.canFinish
                                                ? "Wszystkie wyścigi zakończone. Czas zamknąć sezon!"
                                                : `Do końca sezonu: ${seasonStatus.pendingRaces.length} ${seasonStatus.pendingRaces.length === 1 ? "wyścig" : "wyścigów"}`}
                                    </div>
                                    {!seasonStatus.finished && !seasonStatus.canFinish && (
                                        <div className="mt-1 text-xs text-gray-500 truncate">
                                            {seasonStatus.pendingRaces
                                                .slice(0, 4)
                                                .map(r => `R${r.round}${r.sprintPending && !r.racePending ? " (sprint)" : ""}`)
                                                .join(", ")}
                                            {seasonStatus.pendingRaces.length > 4 ? "…" : ""}
                                        </div>
                                    )}
                                </div>
                            </div>
                            <div className="mt-4 flex flex-wrap gap-2">
                                {!seasonStatus.finished && (
                                    <button
                                        onClick={handleFinishSeason}
                                        disabled={seasonBusy}
                                        className={clsx(
                                            "flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-black uppercase tracking-wider transition-all disabled:opacity-50",
                                            seasonStatus.canFinish
                                                ? "bg-[#E60000] text-white hover:bg-red-700"
                                                : "bg-[#2C2C2E] text-gray-400 hover:bg-white/10"
                                        )}
                                    >
                                        <Flag className="w-4 h-4" /> Zakończ sezon
                                    </button>
                                )}
                                <Link
                                    href="/season/wrapped"
                                    className="flex items-center gap-2 rounded-xl bg-[#2C2C2E] px-4 py-2.5 text-xs font-black uppercase tracking-wider text-white hover:bg-white/10"
                                >
                                    <Trophy className="w-4 h-4" /> {seasonStatus.finished ? "Podsumowanie" : "Podgląd podsumowania"}
                                </Link>
                                {seasonStatus.finished && (
                                    <button
                                        onClick={handleReopenSeason}
                                        disabled={seasonBusy}
                                        className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-gray-500 hover:text-white disabled:opacity-50"
                                    >
                                        <Unlock className="w-4 h-4" /> Cofnij zakończenie
                                    </button>
                                )}
                            </div>
                        </div>
                    )}

                    {showForm && (
                        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[70] flex items-center justify-center p-4">
                            <div className="bg-[#1C1C1E] border border-white/10 rounded-3xl p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
                                <div className="flex items-center justify-between mb-6">
                                    <h2 className="text-xl font-black text-white uppercase tracking-tight">
                                        {formRaceId ? "Edytuj" : "Nowy"} <span className="text-[#E60000]">Wyścig</span>
                                    </h2>
                                    <button onClick={resetForm} className="p-2 hover:bg-white/10 rounded-xl transition-colors">
                                        <X className="w-5 h-5 text-gray-400" />
                                    </button>
                                </div>

                                <form onSubmit={handleRaceSubmit} className="space-y-4">
                                     <div>
                                        <label className="text-[10px] uppercase font-bold text-gray-500 tracking-widest mb-1 block">
                                            Runda *
                                        </label>
                                        <input
                                            type="number"
                                            value={formRaceRound}
                                            onChange={(e) => setFormRaceRound(e.target.value)}
                                            placeholder="1"
                                            className="w-full bg-[#2C2C2E] border border-white/10 p-3 rounded-xl text-white placeholder-gray-600 font-medium focus:border-[#E60000] outline-none transition-colors"
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label className="text-[10px] uppercase font-bold text-gray-500 tracking-widest mb-1 block">
                                            Nazwa *
                                        </label>
                                        <input
                                            type="text"
                                            value={formRaceName}
                                            onChange={(e) => setFormRaceName(e.target.value)}
                                            placeholder="Grand Prix Bahrajnu"
                                            className="w-full bg-[#2C2C2E] border border-white/10 p-3 rounded-xl text-white placeholder-gray-600 font-medium focus:border-[#E60000] outline-none transition-colors"
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label className="text-[10px] uppercase font-bold text-gray-500 tracking-widest mb-1 block">
                                            Data i Czas (Warszawa 🇵🇱) *
                                        </label>
                                        <input
                                            type="text"
                                            value={formRaceDate}
                                            onChange={(e) => setFormRaceDate(e.target.value)}
                                            placeholder="23/05/2026 18:00"
                                            className="w-full bg-[#2C2C2E] border border-white/10 p-3 rounded-xl text-white placeholder-gray-600 font-medium focus:border-[#E60000] outline-none transition-colors font-mono tracking-wide"
                                            required
                                        />
                                        <span className="text-[9px] text-gray-600 mt-1 block">Format: DD/MM/RRRR GG:MM (24h)</span>
                                    </div>

                                    <div>
                                        <label className="text-[10px] uppercase font-bold text-gray-500 tracking-widest mb-1 block">
                                            Lokalizacja *
                                        </label>
                                        <input
                                            type="text"
                                            value={formRaceLocation}
                                            onChange={(e) => setFormRaceLocation(e.target.value)}
                                            placeholder="Sakhir"
                                            className="w-full bg-[#2C2C2E] border border-white/10 p-3 rounded-xl text-white placeholder-gray-600 font-medium focus:border-[#E60000] outline-none transition-colors"
                                            required
                                        />
                                    </div>
                                    
                                     <div>
                                        <label className="text-[10px] uppercase font-bold text-gray-500 tracking-widest mb-1 block">
                                            Track Image URL (Optional)
                                        </label>
                                        <input
                                            type="url"
                                            value={formRaceTrackImage}
                                            onChange={(e) => setFormRaceTrackImage(e.target.value)}
                                            placeholder="https://..."
                                            className="w-full bg-[#2C2C2E] border border-white/10 p-3 rounded-xl text-white placeholder-gray-600 font-medium focus:border-[#E60000] outline-none transition-colors"
                                        />
                                    </div>

                                     <div>
                                        <label className="text-[10px] uppercase font-bold text-gray-500 tracking-widest mb-1 block">
                                            Kraj (Opcjonalne)
                                        </label>
                                        <input
                                            type="text"
                                            value={formRaceCountry}
                                            onChange={(e) => setFormRaceCountry(e.target.value)}
                                            placeholder="Bahrain"
                                            className="w-full bg-[#2C2C2E] border border-white/10 p-3 rounded-xl text-white placeholder-gray-600 font-medium focus:border-[#E60000] outline-none transition-colors"
                                        />
                                    </div>

                                    <div className="flex items-center gap-3 bg-[#2C2C2E] border border-white/10 p-3 rounded-xl mt-4">
                                        <input
                                            type="checkbox"
                                            id="hasSprintCheck"
                                            checked={formRaceHasSprint}
                                            onChange={(e) => setFormRaceHasSprint(e.target.checked)}
                                            className="w-5 h-5 accent-[#E60000] rounded focus:ring-0 cursor-pointer"
                                        />
                                        <div className="flex-1">
                                            <label htmlFor="hasSprintCheck" className="text-white font-bold text-sm cursor-pointer select-none block">
                                                ⚡ Runda ze sprintem
                                            </label>
                                        </div>
                                    </div>

                                    {formRaceHasSprint && (
                                        <div>
                                            <label className="text-[10px] uppercase font-bold text-gray-500 tracking-widest mb-1 block">
                                                Data i Czas Sprintu (Warszawa 🇵🇱) *
                                            </label>
                                            <input
                                                type="text"
                                                value={formRaceSprintDate}
                                                onChange={(e) => setFormRaceSprintDate(e.target.value)}
                                                placeholder="22/05/2026 15:30"
                                                className="w-full bg-[#2C2C2E] border border-white/10 p-3 rounded-xl text-white placeholder-gray-600 font-medium focus:border-[#E60000] outline-none transition-colors font-mono tracking-wide"
                                                required={formRaceHasSprint}
                                            />
                                            <span className="text-[9px] text-gray-600 mt-1 block">Format: DD/MM/RRRR GG:MM (24h)</span>
                                        </div>
                                    )}


                                    <button
                                        type="submit"
                                        disabled={formLoading}
                                        className={clsx(
                                            "w-full bg-[#E60000] text-white p-4 rounded-xl font-black uppercase tracking-wider text-lg shadow-lg shadow-red-900/20 active:scale-95 transition-all mt-2",
                                            formLoading && "opacity-50 cursor-not-allowed"
                                        )}
                                    >
                                        {formLoading
                                            ? "Zapisywanie..."
                                            : formRaceId
                                                ? "Zapisz zmiany"
                                                : "Dodaj wyścig"}
                                    </button>
                                </form>
                            </div>
                        </div>
                    )}

                    <div className="space-y-4">
                        {races.map(race => (
                             <div key={race.id} className={clsx(
                                "bg-[#1C1C1E] border rounded-2xl p-5 hover:bg-[#252528] transition-all group flex flex-col gap-4",
                                race.completed ? "border-green-500/20" : race.canceled ? "border-red-500/20 opacity-70 hover:opacity-100" : "border-white/5"
                             )}>
                                <div className="flex flex-col md:flex-row lg:items-center justify-between gap-4">
                                    <div className="flex items-start md:items-center gap-4">
                                         <div className={clsx(
                                            "w-12 h-12 rounded-xl flex flex-col items-center justify-center border",
                                            race.completed ? "bg-green-900/20 border-green-500/20" : race.canceled ? "bg-red-900/20 border-red-500/20" : "bg-[#2C2C2E] border-white/5"
                                         )}>
                                            <span className="text-[8px] uppercase text-gray-500 font-bold">Runda</span>
                                            <span className="text-xl font-black text-white">{race.round}</span>
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-white text-lg flex items-center gap-2">
                                                {race.name}
                                                {race.completed && (
                                                    <span className="text-[10px] bg-green-900/30 text-green-400 px-2 py-0.5 rounded-full border border-green-500/20 font-bold uppercase tracking-wider flex items-center gap-1">
                                                        <CheckCircle2 className="w-3 h-3" />
                                                        W Zakończony
                                                    </span>
                                                )}
                                                {race.hasSprint && race.sprintCompleted && (
                                                    <span className="text-[10px] bg-orange-900/30 text-orange-400 px-2 py-0.5 rounded-full border border-orange-500/20 font-bold uppercase tracking-wider flex items-center gap-1">
                                                        <CheckCircle2 className="w-3 h-3" />
                                                        S Zakończony
                                                    </span>
                                                )}
                                                {race.canceled && (
                                                    <span className="text-[10px] bg-red-900/30 text-red-500 px-2 py-0.5 rounded-full border border-red-500/20 font-bold uppercase tracking-wider flex items-center gap-1">
                                                        <X className="w-3 h-3" />
                                                        Odwołany
                                                    </span>
                                                )}
                                            </h3>
                                            <div className="text-gray-500 text-xs font-medium flex items-center gap-2">
                                                <span>{race.location}</span>
                                                <span>·</span>
                                                <span className={new Date(race.date) < new Date() ? "text-gray-600" : "text-[#E60000] font-bold"}>
                                                    {formatWarsawDateTime(race.date)}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                    
                                    <div className="flex flex-wrap items-center gap-2 md:gap-3 w-full md:w-auto mt-2 md:mt-0">
                                        <button
                                            onClick={() => handleToggleCanceled(race.id, race.name, race.canceled || false)}
                                            className={clsx(
                                                "text-[10px] px-3 py-1.5 rounded-lg font-bold uppercase tracking-wider border transition-all",
                                                race.canceled 
                                                    ? "bg-white/10 text-white border-white/20 hover:bg-white/20" 
                                                    : "bg-[#2C2C2E] text-gray-400 border-white/10 hover:bg-white/10"
                                            )}
                                        >
                                            {race.canceled ? "Przywróć" : "Odwołaj"}
                                        </button>
                                        {/* Finish/Results button for Sprint */}
                                        {race.hasSprint && (
                                            <button
                                                onClick={() => setFinishingRace({...race, finishTarget: 'sprint'} as any)}
                                                className={clsx(
                                                    "text-[10px] px-3 py-1.5 rounded-lg font-bold uppercase tracking-wider border transition-all flex items-center gap-1.5",
                                                    race.sprintCompleted
                                                        ? "bg-green-900/30 text-green-400 border-green-500/20 hover:bg-green-900/50"
                                                        : (race.sprintDate && new Date(race.sprintDate) < new Date())
                                                            ? "bg-[#E60000] text-white border-[#E60000] hover:bg-red-700 shadow-lg shadow-red-900/20"
                                                            : "bg-[#2C2C2E] text-gray-400 border-white/10 hover:bg-white/10"
                                                )}
                                            >
                                                {race.sprintCompleted ? (
                                                    <><CheckCircle2 className="w-3 h-3" /> Wyniki Sprintu</>
                                                ) : (
                                                    <><Trophy className="w-3 h-3" /> Zakończ Sprint</>
                                                )}
                                            </button>
                                        )}
                                        {/* Finish/Results button for Main Race */}
                                        <button
                                            onClick={() => setFinishingRace({...race, finishTarget: 'race'} as any)}
                                            className={clsx(
                                                "text-[10px] px-3 py-1.5 rounded-lg font-bold uppercase tracking-wider border transition-all flex items-center gap-1.5",
                                                race.completed
                                                    ? "bg-green-900/30 text-green-400 border-green-500/20 hover:bg-green-900/50"
                                                    : new Date(race.date) < new Date()
                                                        ? "bg-[#E60000] text-white border-[#E60000] hover:bg-red-700 shadow-lg shadow-red-900/20"
                                                        : "bg-[#2C2C2E] text-gray-400 border-white/10 hover:bg-white/10"
                                            )}
                                        >
                                            {race.completed ? (
                                                <><CheckCircle2 className="w-3 h-3" /> Wyniki Wyścigu</>
                                            ) : (
                                                <><Trophy className="w-3 h-3" /> Zakończ Wyścig</>
                                            )}
                                        </button>
                                        {race.trackImage ? (
                                             <span className="text-[10px] bg-green-900/30 text-green-400 px-2 py-1 rounded border border-green-500/20 font-bold uppercase tracking-wider">
                                                 Mapa OK
                                             </span>
                                        ) : (
                                            <span className="text-[10px] bg-gray-800 text-gray-500 px-2 py-1 rounded border border-white/10 font-bold uppercase tracking-wider">
                                                 Brak Mapy
                                             </span>
                                        )}
                                        <div className="flex items-center gap-1">
                                             <button
                                                onClick={() => openRaceForm(race)}
                                                className="p-2 hover:bg-white/10 rounded-xl transition-colors"
                                                title="Edytuj"
                                            >
                                                <Edit3 className="w-4 h-4 text-gray-400" />
                                            </button>
                                             <button
                                                onClick={() => handleDeleteRace(race.id, race.name)}
                                                className="p-2 hover:bg-red-900/30 rounded-xl transition-colors"
                                                title="Usuń"
                                            >
                                                <Trash2 className="w-4 h-4 text-red-500" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                             </div>
                        ))}
                    </div>

                    {/* Finish Race Modal */}
                    {finishingRace && (
                        <FinishRaceModal
                            race={finishingRace}
                            onClose={() => setFinishingRace(null)}
                            onFinished={handleRaceFinished}
                        />
                    )}
                </>
            )}

            {/* Content Content - Users */}
            {activeTab === "users" && (
                <div className="space-y-4">
                    {/* User Details Modal */}
                    {(selectedUser || detailsLoading) && (
                        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[70] flex items-center justify-center p-4">
                            <div className="bg-[#1C1C1E] border border-white/10 rounded-3xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                                <div className="flex items-center justify-between mb-6">
                                    <h2 className="text-xl font-black text-white uppercase tracking-tight">
                                        Szczegóły <span className="text-[#E60000]">Użytkownika</span>
                                    </h2>
                                    <button onClick={() => setSelectedUser(null)} className="p-2 hover:bg-white/10 rounded-xl transition-colors">
                                        <X className="w-5 h-5 text-gray-400" />
                                    </button>
                                </div>

                                {detailsLoading ? (
                                    <div className="flex justify-center p-8">
                                        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-[#E60000]"></div>
                                    </div>
                                ) : selectedUser && (
                                    <div className="space-y-8">
                                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 pb-6">
                                            <div className="flex items-center gap-4">
                                                <div className="w-16 h-16 rounded-full bg-[#2C2C2E] flex items-center justify-center font-black text-2xl text-gray-500 border-2 border-white/5">
                                                    {selectedUser.name?.[0] || "U"}
                                                </div>
                                                <div>
                                                    <h3 className="text-2xl font-bold text-white">{selectedUser.name || "Anonim"}</h3>
                                                    <p className="text-gray-500 font-medium">@{selectedUser.username}</p>
                                                </div>
                                            </div>
                                            <div className="flex flex-col items-end gap-2">
                                                <div className="text-[10px] text-gray-500 font-black uppercase tracking-widest">Głosowanie sezonowe</div>
                                                <button
                                                    onClick={(e) => { e.stopPropagation(); handleToggleSeasonUnlock(selectedUser.id, !selectedUser.unlockedSeason); }}
                                                    className={clsx(
                                                        "px-3 py-1.5 rounded-xl uppercase text-[10px] font-black tracking-tight border transition-all flex items-center gap-2",
                                                        selectedUser.unlockedSeason
                                                            ? "bg-green-500/10 text-green-400 border-green-500/20"
                                                            : "bg-red-500/10 text-red-400 border-red-500/20"
                                                    )}
                                                >
                                                    {selectedUser.unlockedSeason ? <><Unlock className="w-3 h-3" /> Odblokowane</> : <><Lock className="w-3 h-3" /> Zablokowane</>}
                                                </button>
                                                <button
                                                    onClick={(e) => { e.stopPropagation(); handleGenerateResetLink(selectedUser.id); }}
                                                    disabled={generatingLink}
                                                    className={clsx(
                                                        "px-3 py-1.5 rounded-xl uppercase text-[10px] font-black tracking-tight border transition-all flex items-center gap-2 w-full justify-center mt-2",
                                                        "bg-blue-500/10 text-blue-400 border-blue-500/20 hover:bg-blue-500/20"
                                                    )}
                                                >
                                                    <KeyRound className="w-3 h-3" /> {generatingLink ? "Generowanie..." : "Reset Hasła"}
                                                </button>
                                            </div>
                                        </div>

                                        {resetLink && (
                                            <div className="bg-blue-900/20 border border-blue-500/20 rounded-xl p-4 flex flex-col gap-2 relative">
                                                <div className="text-[10px] text-blue-400 font-black uppercase tracking-widest flex items-center gap-2">
                                                    <KeyRound className="w-3 h-3" /> Jednorazowy link do resetu (Ważny 1h)
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <input 
                                                        readOnly 
                                                        value={resetLink} 
                                                        className="flex-1 bg-black/40 border border-white/5 p-2 rounded-lg text-xs font-mono text-white/80 focus:outline-none focus:border-blue-500/30" 
                                                    />
                                                    <button
                                                        onClick={() => {
                                                            navigator.clipboard.writeText(resetLink);
                                                            toast.success("Skopiowano link!");
                                                        }}
                                                        className="p-2 bg-blue-500/20 hover:bg-blue-500/40 border border-blue-500/30 rounded-lg transition-colors text-blue-300"
                                                        title="Kopiuj"
                                                    >
                                                        <Copy className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            </div>
                                        )}

                                        {selectedUser.stats && (
                                            <div className="grid grid-cols-3 gap-3">
                                                <div className="bg-white/5 rounded-2xl p-4 text-center border border-white/5">
                                                    <div className="text-2xl font-black text-white">{selectedUser.stats.totalPoints}</div>
                                                    <div className="text-[10px] text-gray-500 uppercase font-bold tracking-tight">Punkty</div>
                                                </div>
                                                <div className="bg-white/5 rounded-2xl p-4 text-center border border-white/5">
                                                    <div className="text-2xl font-black text-[#E60000]">{selectedUser.stats.perfectPredictions}</div>
                                                    <div className="text-[10px] text-gray-500 uppercase font-bold tracking-tight">Idealne</div>
                                                </div>
                                                <div className="bg-white/5 rounded-2xl p-4 text-center border border-white/5">
                                                    <div className="text-2xl font-black text-white">{selectedUser.stats.racesCount}</div>
                                                    <div className="text-[10px] text-gray-500 uppercase font-bold tracking-tight">Wyścigi</div>
                                                </div>
                                            </div>
                                        )}

                                        {/* Season Votes */}
                                        <div>
                                            <h4 className="text-xs font-black text-gray-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                                                <Trophy className="w-4 h-4 text-[#E60000]" />
                                                Typy Sezonowe ({selectedUser.seasonVotes.length})
                                            </h4>
                                            {selectedUser.seasonVotes.length > 0 ? (
                                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                                                    {selectedUser.seasonVotes.slice(0, 12).map((vote) => (
                                                        <div key={vote.position} className="flex flex-col bg-white/[0.03] p-2 rounded-xl border border-white/5">
                                                            <div className="text-[10px] font-black text-gray-500 mb-1">P{vote.position}</div>
                                                            <div className="text-[11px] font-bold text-white truncate">{vote.driver}</div>
                                                            <div className="text-[9px] text-gray-600 uppercase truncate">{vote.team}</div>
                                                        </div>
                                                    ))}
                                                    {selectedUser.seasonVotes.length > 12 && (
                                                        <div className="flex items-center justify-center bg-white/[0.01] p-2 rounded-xl border border-dashed border-white/5 text-[10px] text-gray-600 font-bold">
                                                            + {selectedUser.seasonVotes.length - 12} więcej
                                                        </div>
                                                    )}
                                                </div>
                                            ) : (
                                                <p className="text-gray-600 text-sm italic">Brak typów na sezon.</p>
                                            )}
                                        </div>

                                        {/* Race Votes Grouped */}
                                        <div>
                                            <h4 className="text-xs font-black text-gray-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                                                <Flag className="w-4 h-4 text-white" />
                                                Głosy na Wyścigi
                                            </h4>
                                            {selectedUser.raceVotes.length > 0 ? (
                                                <div className="space-y-4">
                                                    {Object.entries(
                                                        selectedUser.raceVotes.reduce((acc, vote) => {
                                                            const parts = vote.raceRound.split('-');
                                                            const round = parts[1];
                                                            const type = vote.raceRound.startsWith('sprint') ? 'Sprint' : 'Wyścig';
                                                            const key = `Runda ${round} (${type})`;
                                                            if (!acc[key]) acc[key] = [];
                                                            acc[key].push(vote);
                                                            return acc;
                                                        }, {} as Record<string, typeof selectedUser.raceVotes>)
                                                    ).sort((a, b) => {
                                                        const rA = parseInt(a[0].match(/\d+/)?.[0] || '0');
                                                        const rB = parseInt(b[0].match(/\d+/)?.[0] || '0');
                                                        return rB - rA;
                                                    }).map(([groupName, votes]) => (
                                                        <div key={groupName} className="bg-white/[0.03] rounded-2xl p-4 overflow-hidden border border-white/5">
                                                            <div className="text-[10px] font-black text-[#E60000] uppercase tracking-widest mb-3 flex items-center justify-between">
                                                                {groupName}
                                                                <span className="text-gray-500 text-[9px]">{votes.length} kierowców</span>
                                                            </div>
                                                            <div className="flex flex-wrap gap-1.5">
                                                                {votes.sort((a, b) => {
                                                                    const pA = parseInt(a.raceRound.split('-').pop() || '0');
                                                                    const pB = parseInt(b.raceRound.split('-').pop() || '0');
                                                                    return pA - pB;
                                                                }).map((v, idx) => (
                                                                    <div key={idx} className="bg-[#2C2C2E] px-2 py-1.5 rounded-lg flex items-center gap-2 border border-white/5">
                                                                        <span className="text-[9px] font-black text-gray-500">P{v.raceRound.split('-').pop()}</span>
                                                                        <span className="text-[11px] font-bold text-white shrink-0">{v.driver}</span>
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            ) : (
                                                <p className="text-gray-600 text-sm italic">Brak głosów na wyścigi.</p>
                                            )}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {users.map(userRow => (
                        <div 
                            key={userRow.id} 
                            onClick={() => handleUserClick(userRow.id)}
                            className="bg-[#1C1C1E] border border-white/5 rounded-2xl p-5 hover:bg-[#252528] transition-colors cursor-pointer group flex flex-col sm:flex-row sm:items-start justify-between gap-4"
                        >
                            <div className="flex flex-col sm:flex-row justify-between w-full h-full">
                                <div className="flex items-center gap-4">
                                    <div className={clsx(
                                        "w-12 h-12 rounded-full flex items-center justify-center font-black text-lg border-2",
                                        userRow.isAdmin ? "bg-red-900/20 text-[#E60000] border-[#E60000]" : "bg-[#2C2C2E] text-gray-400 border-transparent"
                                    )}>
                                        {userRow.isAdmin ? <Shield className="w-5 h-5" /> : (userRow.name?.[0] || "U")}
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <h3 className="font-bold text-white text-lg group-hover:text-[#E60000] transition-colors">{userRow.name || "Anonim"}</h3>
                                            {userRow.isAdmin && (
                                                <span className="bg-[#E60000] text-white text-[10px] font-bold px-2 py-0.5 rounded-full">ADMIN</span>
                                            )}
                                        </div>
                                        <div className="text-gray-500 text-xs font-medium">@{userRow.username} · {userRow.team}</div>
                                    </div>
                                </div>
                                <div className="text-right flex items-start gap-4 self-end sm:self-auto mt-4 sm:mt-0">
                                    <div className="flex flex-col gap-1 items-end">
                                        <div className="flex items-center gap-1.5 text-xs text-gray-400 font-bold uppercase tracking-wider">
                                            <Trophy className="w-3 h-3 text-[#E60000]" />
                                            <span className="text-white">{userRow.seasonVotesCount}</span>
                                            <span className="opacity-50">Sezon</span>
                                        </div>
                                        <div className="flex items-center gap-1.5 text-xs text-gray-400 font-bold uppercase tracking-wider">
                                            <Flag className="w-3 h-3 text-white" />
                                            <span className="text-white">{userRow.votesCount}</span>
                                            <span className="opacity-50">Wyścig</span>
                                        </div>
                                        {!userRow.isAdmin && (
                                            <button
                                                onClick={(e) => { e.stopPropagation(); handleToggleSeasonUnlock(userRow.id, !userRow.unlockedSeason); }}
                                                className={clsx(
                                                    "text-[9px] px-1.5 py-0.5 rounded uppercase font-bold tracking-wider border transition-colors cursor-pointer mt-1 flex items-center gap-1",
                                                    userRow.unlockedSeason
                                                        ? "bg-green-900/30 text-green-300 border-green-500/30"
                                                        : "bg-red-900/30 text-red-300 border-red-500/20"
                                                )}
                                            >
                                                {userRow.unlockedSeason ? <><Unlock className="w-2.5 h-2.5" /> Odblokowany</> : <><Lock className="w-2.5 h-2.5" /> Zablokowany</>}
                                            </button>
                                        )}
                                    </div>
                                    
                                    {!userRow.isAdmin && (
                                        <button 
                                            onClick={(e) => handleDeleteUser(userRow.id, userRow.username, e)}
                                            className="p-2 hover:bg-red-900/30 rounded-lg text-gray-600 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
                                            title="Usuń użytkownika"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
