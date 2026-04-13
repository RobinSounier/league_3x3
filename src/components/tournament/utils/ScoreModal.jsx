import React, { useEffect, useState, useMemo } from 'react';
import ButtonLoader from "../../loader/ButtonLoader.jsx";
import { useDispatch, useSelector } from "react-redux";
import { fetchTeamsByIri } from "../../../store/Team/TeamSlice.jsx";

// ─── Stat field config ───────────────────────────────────────────────
const STAT_SECTIONS = [
    {
        label: 'Scoring',
        fields: [
            { key: 'twoPointsMade',       short: '2PT',  label: '2 Pts Made' },
            { key: 'twoPointsAttempted',   short: '2PA',  label: '2 Pts Att.' },
            { key: 'onePointsMade',        short: '1PT',  label: '1 Pt Made' },
            { key: 'onePointsAttempted',   short: '1PA',  label: '1 Pt Att.' },
            { key: 'freeThrowsMade',       short: 'FTM',  label: 'LF Réussis' },
            { key: 'freeThrowsAttempted',  short: 'FTA',  label: 'LF Tentés' },
        ],
    },
    {
        label: 'Jeu',
        fields: [
            { key: 'rebounds',       short: 'REB', label: 'Rebonds' },
            { key: 'assists',        short: 'AST', label: 'Passes D.' },
            { key: 'steals',         short: 'STL', label: 'Interceptions' },
            { key: 'blocks',         short: 'BLK', label: 'Contres' },
        ],
    },
    {
        label: 'Fautes',
        fields: [
            { key: 'foulsCommitted', short: 'FC',  label: 'Fautes C.' },
            { key: 'foulsReceived',  short: 'FR',  label: 'Fautes R.' },
        ],
    },
];

const ALL_STAT_KEYS = STAT_SECTIONS.flatMap(s => s.fields.map(f => f.key));

const defaultStats = () =>
    ALL_STAT_KEYS.reduce((acc, k) => ({ ...acc, [k]: 0 }), {});

// ─── Small reusable components ───────────────────────────────────────
const StatInput = ({ value, onChange, label, shortLabel }) => (
    <div className="flex flex-col items-center gap-1">
        <span className="text-[10px] text-white/40 uppercase tracking-wider">{shortLabel}</span>
        <div className="flex items-center gap-1">
            <button
                type="button"
                onClick={() => onChange(Math.max(0, value - 1))}
                className="w-6 h-6 flex items-center justify-center rounded-md bg-white/5 text-white/40 hover:bg-white/10 hover:text-white transition-all text-xs font-bold"
            >
                −
            </button>
            <span className="w-7 text-center text-white font-semibold text-sm tabular-nums">{value}</span>
            <button
                type="button"
                onClick={() => onChange(value + 1)}
                className="w-6 h-6 flex items-center justify-center rounded-md bg-white/5 text-white/40 hover:bg-white/10 hover:text-white transition-all text-xs font-bold"
            >
                +
            </button>
        </div>
        <span className="text-[9px] text-white/25 hidden sm:block">{label}</span>
    </div>
);

const TabButton = ({ active, onClick, children, accent }) => (
    <button
        type="button"
        onClick={onClick}
        className={`
            flex-1 text-xs font-semibold py-2 px-3 rounded-lg transition-all
            ${active
            ? `${accent} border border-current/20`
            : 'text-white/40 hover:text-white/60 border border-transparent'
        }
        `}
    >
        {children}
    </button>
);

const getPlayerKey = (player) => {
    if (!player) return null;

    if (typeof player === 'string') {
        return player;
    }
    const id = player['@id'] || player.id;

    if (id === undefined || id === null) {
        return `unknown-${Math.random()}`;
    }

    return id.toString();
};

const ScoreModal = ({ game, onClose, onSubmit, onSubmitStats, teamHomeName, teamAwayName }) => {
    const [scoreHome, setScoreHome] = useState(game.scoreHome ?? '');
    const [scoreAway, setScoreAway] = useState(game.scoreAway ?? '');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    // Stats mode
    const [showStats, setShowStats] = useState(false);
    const [activeTeamTab, setActiveTeamTab] = useState('home');
    const [playerStats, setPlayerStats] = useState({});
    const [activePlayerId, setActivePlayerId] = useState(null);

    const dispatch = useDispatch();
    const { teams } = useSelector((state) => state.team);

    // ── Fetch les deux équipes séparément via leurs IRI ──
    useEffect(() => {
        if (game.teamHome) dispatch(fetchTeamsByIri(game.teamHome));
        if (game.teamAway) dispatch(fetchTeamsByIri(game.teamAway));
    }, [dispatch, game.teamHome, game.teamAway]);

    const homePlayers = useMemo(() => {
        if (!teams || !game.teamHome) return [];
        const team = teams.find(t => t['@id'] === game.teamHome);
        return team?.players ?? [];
    }, [teams, game.teamHome]);

    const awayPlayers = useMemo(() => {
        if (!teams || !game.teamAway) return [];
        const team = teams.find(t => t['@id'] === game.teamAway);
        return team?.players ?? [];
    }, [teams, game.teamAway]);



    const currentPlayers = activeTeamTab === 'home' ? homePlayers : awayPlayers;

    const getPlayerStats = (player) => {
        const key = getPlayerKey(player);
        return playerStats[key] ?? defaultStats();
    };

    const updatePlayerStat = (player, key, value) => {
        const pKey = getPlayerKey(player);
        setPlayerStats(prev => ({
            ...prev,
            [pKey]: {
                ...(prev[pKey] ?? defaultStats()),
                [key]: value,
            },
        }));
    };

    const computePoints = (stats) =>
        (stats.twoPointsMade ?? 0) * 2 +
        (stats.onePointsMade ?? 0) * 1 +
        (stats.freeThrowsMade ?? 0) * 1;

    // ─── Submit ──────────────────────────────────────────────────────
    const handleSubmit = async () => {
        setError('');
        const home = parseInt(scoreHome);
        const away = parseInt(scoreAway);

        if (isNaN(home) || isNaN(away)) {
            setError('Veuillez entrer les deux scores');
            return;
        }
        if (home === away) {
            setError('Pas de match nul en élimination directe');
            return;
        }

        // --- Logique de détermination du gagnant ---
        const winnerSide = home > away ? 'home' : 'away';



        setIsLoading(true);
        try {
            await onSubmit(game.id, home, away);

            if (Object.keys(playerStats).length > 0) {
                const statsPayload = Object.entries(playerStats).map(([playerKey, stats]) => {

                    const userIri = playerKey.startsWith('/api/')
                        ? playerKey
                        : `/api/users/${playerKey}`;

                    const isHomePlayer = homePlayers.some(p => getPlayerKey(p) === playerKey);
                    const playerSide = isHomePlayer ? 'home' : 'away';

                    const hasWon = playerSide === winnerSide;

                    return {
                        user: userIri,
                        tournament: typeof game.tournament === 'string' ? game.tournament : game.tournament?.['@id'] || game.tournament?.id,
                        category: typeof game.category === 'string' ? game.category : game.category?.['@id'] || game.category?.id,
                        pointsScored: computePoints(stats),
                        matchesPlayed: 1,
                        wins: hasWon ? 1 : 0,
                        losses: hasWon ? 0 : 1,
                        ...stats,
                    };
                });

                for (const stat of statsPayload) {
                    await onSubmitStats(stat);
                }
            }

            onClose();
        } catch (err) {
            setError(err.response?.data?.message || 'Erreur lors de la soumission');
        } finally {
            setIsLoading(false);
        }
    };



    return (
        <div
            className="fixed inset-0 z-9999 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
            onClick={onClose}
        >
            <div
                className="w-full max-w-[90vw] bg-[#0a0a0a] border border-white/10 rounded-2xl shadow-2xl flex flex-col max-h-[90vh]"
                onClick={(e) => e.stopPropagation()}
            >
                {/* ── Header ── */}
                <div className="flex justify-between items-center px-6 pt-5 pb-3">
                    <h3 className="text-white font-semibold text-base">Entrer le score</h3>
                    <button
                        onClick={onClose}
                        className="text-white/40 hover:text-white text-xl leading-none"
                    >
                        &times;
                    </button>
                </div>

                {/* ── Score inputs ── */}
                <div className="px-6 pb-4">
                    <div className="flex items-center gap-3">
                        <div className="flex-1">
                            <p className="text-white/60 text-xs mb-1">{teamHomeName}</p>
                            <input
                                type="number"
                                min="0"
                                value={scoreHome}
                                onChange={(e) => setScoreHome(e.target.value)}
                                className="w-full bg-white/5 border border-white/10 text-white text-center text-lg font-bold rounded-lg px-3 py-2 focus:outline-none focus:border-white/30 transition-colors"
                            />
                        </div>
                        <span className="text-white/30 text-lg font-bold mt-5">—</span>
                        <div className="flex-1">
                            <p className="text-white/60 text-xs mb-1 text-right">{teamAwayName}</p>
                            <input
                                type="number"
                                min="0"
                                value={scoreAway}
                                onChange={(e) => setScoreAway(e.target.value)}
                                className="w-full bg-white/5 border border-white/10 text-white text-center text-lg font-bold rounded-lg px-3 py-2 focus:outline-none focus:border-white/30 transition-colors"
                            />
                        </div>
                    </div>
                </div>

                {/* ── Toggle stats section ── */}
                <div className="px-6 pb-3">
                    <button
                        type="button"
                        onClick={() => setShowStats(!showStats)}
                        className="w-full flex items-center justify-between text-xs text-white/50 hover:text-white/70 transition-colors py-2 border-t border-white/5"
                    >
                        <span className="flex items-center gap-2">
                            <svg className={`w-3 h-3 transition-transform ${showStats ? 'rotate-90' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                            </svg>
                            Statistiques joueurs
                        </span>
                        {Object.keys(playerStats).length > 0 && (
                            <span className="text-[10px] bg-green-500/20 text-green-400 px-2 py-0.5 rounded-full">
                                {Object.keys(playerStats).length} joueur(s)
                            </span>
                        )}
                    </button>
                </div>

                {showStats && (
                    <div className="flex-1 overflow-hidden flex flex-col border-t border-white/5 mx-6">
                        {/* Team tabs */}
                        <div className="flex gap-2 py-3">
                            <TabButton
                                active={activeTeamTab === 'home'}
                                onClick={() => { setActiveTeamTab('home'); setActivePlayerId(null); }}
                                accent="text-blue-400 bg-blue-500/10"
                            >
                                {teamHomeName}
                            </TabButton>
                            <TabButton
                                active={activeTeamTab === 'away'}
                                onClick={() => { setActiveTeamTab('away'); setActivePlayerId(null); }}
                                accent="text-orange-400 bg-orange-500/10"
                            >
                                {teamAwayName}
                            </TabButton>
                        </div>

                        {/* Player list + stat editing area */}
                        <div className="flex-1 overflow-y-auto pb-3 space-y-2 custom-scrollbar">
                            {currentPlayers.length === 0 ? (
                                <p className="text-white/30 text-xs text-center py-4">
                                    Aucun joueur trouvé pour cette équipe
                                </p>
                            ) : (
                                currentPlayers.map((player) => {
                                    // CORRECTION ICI : pid défini AVANT pName
                                    const pid = getPlayerKey(player);

                                    const pName = player.firstName
                                        ? `${player.firstName} ${player.lastName ?? ''}`
                                        : player.username ?? `Joueur #${pid}`;

                                    const isActive = activePlayerId === pid;
                                    const pStats = getPlayerStats(player);
                                    const pts = computePoints(pStats);

                                    return (
                                        <div key={pid} className="rounded-xl border border-white/5 overflow-hidden">
                                            {/* Player row */}
                                            <button
                                                type="button"
                                                onClick={() => setActivePlayerId(isActive ? null : pid)}
                                                className={`
                                                    w-full flex items-center justify-between px-3 py-2.5 text-left transition-all
                                                    ${isActive ? 'bg-white/5' : 'hover:bg-white/3'}
                                                `}
                                            >
                                                <div className="flex items-center gap-2">
                                                    {player.number != null && (
                                                        <span className="text-[10px] font-bold text-white/20 w-5 text-center">
                                                            #{player.number}
                                                        </span>
                                                    )}
                                                    <span className="text-white text-sm font-medium">{pName}</span>
                                                </div>
                                                <div className="flex items-center gap-3">
                                                    {pts > 0 && (
                                                        <span className="text-xs font-bold text-green-400 tabular-nums">
                                                            {pts} pts
                                                        </span>
                                                    )}
                                                    <svg
                                                        className={`w-3.5 h-3.5 text-white/30 transition-transform ${isActive ? 'rotate-180' : ''}`}
                                                        fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
                                                    >
                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                                                    </svg>
                                                </div>
                                            </button>

                                            {/* Stat fields (expanded) */}
                                            {isActive && (
                                                <div className="px-3 pb-3 pt-1 space-y-4 bg-white/2 border-t border-white/5">
                                                    {STAT_SECTIONS.map((section) => (
                                                        <div key={section.label}>
                                                            <p className="text-[10px] font-semibold text-white/30 uppercase tracking-widest mb-2">
                                                                {section.label}
                                                            </p>
                                                            <div className="flex flex-wrap gap-x-4 gap-y-3">
                                                                {section.fields.map((field) => (
                                                                    <StatInput
                                                                        key={field.key}
                                                                        value={pStats[field.key]}
                                                                        onChange={(v) => updatePlayerStat(player, field.key, v)}
                                                                        label={field.label}
                                                                        shortLabel={field.short}
                                                                    />
                                                                ))}
                                                            </div>
                                                        </div>
                                                    ))}

                                                    {/* Computed total */}
                                                    <div className="flex items-center justify-between pt-2 border-t border-white/5">
                                                        <span className="text-[10px] text-white/40 uppercase tracking-wider">Total points</span>
                                                        <span className="text-sm font-bold text-white tabular-nums">{pts}</span>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    );
                                })
                            )}
                        </div>
                    </div>
                )}

                {/* ── Error ── */}
                {error && (
                    <p className="text-red-400 text-xs px-6 pb-2">{error}</p>
                )}

                {/* ── Actions ── */}
                <div className="flex gap-2 px-6 pb-5 pt-3 border-t border-white/5">
                    <button
                        onClick={onClose}
                        className="flex-1 text-sm border border-white/10 text-white/60 hover:text-white py-2.5 rounded-lg transition-all"
                    >
                        Annuler
                    </button>
                    {isLoading ? (
                        <div className="flex-1 flex justify-center py-2.5">
                            <ButtonLoader />
                        </div>
                    ) : (
                        <button
                            onClick={handleSubmit}
                            className="flex-1 text-sm bg-green-500/20 text-green-400 hover:bg-green-500/30 border border-green-500/30 py-2.5 rounded-lg transition-all font-medium"
                        >
                            Valider
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ScoreModal;