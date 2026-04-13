import React, { useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPlayerStats } from '../../store/PlayerStat/playerStatSlice';
import PageLoader from '../../components/loader/PageLoader';
import Header from '../../components/UI/Header';
import {useParams} from "react-router-dom";
import { GAME_FIELDS, SHOOTING_FIELDS, STAT_CARDS} from "../../constants/AppConstants.js";
import GameStatRow from "../../components/PlayerStat/GameStatRow.jsx";
import StatHighlight from "../../components/PlayerStat/StatHighlight.jsx";
import ShootingBar from "../../components/PlayerStat/ShootingBar.jsx";
import TournamentStatRow from "../../components/PlayerStat/TournamentStatRow.jsx";

const PlayerStats = () => {
    const dispatch = useDispatch();
    const { id } = useParams();
    const { stats, loading, error } = useSelector((state) => state.playerStats);

    useEffect(() => {
        dispatch(fetchPlayerStats(id));
    }, [dispatch, id]);

    // ─── Groupement des stats par tournoi ───
    const statsByTournament = useMemo(() => {
        if (!stats || !Array.isArray(stats)) return [];

        const grouped = stats.reduce((acc, curr) => {
            // On identifie le tournoi par son IRI ou son ID
            const tId = curr.tournament?.['@id'] || curr.tournament?.id || 'unknown';

            if (!acc[tId]) {
                // Première fois qu'on voit ce tournoi : on crée une copie
                acc[tId] = { ...curr };
            } else {
                // Déjà présent : on additionne les valeurs numériques
                const keysToSum = [
                    'pointsScored', 'matchesPlayed', 'wins', 'losses',
                    'twoPointsMade', 'twoPointsAttempted',
                    'onePointsMade', 'onePointsAttempted',
                    'freeThrowsMade', 'freeThrowsAttempted',
                    'rebounds', 'assists', 'steals', 'blocks',
                    'foulsCommitted', 'foulsReceived'
                ];

                keysToSum.forEach(key => {
                    acc[tId][key] = (acc[tId][key] || 0) + (curr[key] || 0);
                });
            }
            return acc;
        }, {});

        return Object.values(grouped);
    }, [stats]);

    // ─── Agrégation globale (pour les cartes du haut) ───
    const aggregateData = useMemo(() => {
        if (!stats || !Array.isArray(stats) || stats.length === 0) return null;

        const initial = {
            pointsScored: 0, matchesPlayed: 0, wins: 0, losses: 0,
            twoPointsMade: 0, twoPointsAttempted: 0,
            onePointsMade: 0, onePointsAttempted: 0,
            freeThrowsMade: 0, freeThrowsAttempted: 0,
            rebounds: 0, assists: 0, steals: 0, blocks: 0,
            foulsCommitted: 0, foulsReceived: 0,
        };

        const totals = stats.reduce((acc, curr) => {
            Object.keys(initial).forEach(key => {
                acc[key] += (curr[key] ?? 0);
            });
            return acc;
        }, { ...initial });

        const winRate = totals.matchesPlayed > 0
            ? ((totals.wins / totals.matchesPlayed) * 100).toFixed(0)
            : 0;

        return { totals, winRate, matchCount: totals.matchesPlayed };
    }, [stats]);

    if (loading) return <PageLoader />;

    const Name = `${stats[0]?.user?.firstName} - ${stats[0]?.user?.lastName}`

    return (
        <div className="pb-24">
            <Header p="Statistiques" h1={Name} />

            <h1 className='text-4xl font-bold mt-20 text-white uppercase tracking-widest ml-8'>
                Statistique de {Name}
            </h1>

            <div className="px-4 mt-8 max-w-2xl mx-auto space-y-8">
                {error && (
                    <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 text-red-400 text-sm text-center">
                        {error}
                    </div>
                )}

                {!aggregateData ? (
                    <div className="text-center py-20 bg-white/2 rounded-3xl border border-dashed border-white/10">
                        <p className="text-white/30 text-sm italic">Aucune donnée statistique actuelle.</p>
                    </div>
                ) : (
                    <>
                        {/* ── Résumé Global ── */}
                        <div className="grid grid-cols-2 gap-3">
                            {STAT_CARDS.map((card) => (
                                <StatHighlight
                                    key={card.key}
                                    {...card}
                                    value={aggregateData.totals[card.key]}
                                />
                            ))}
                        </div>

                        {/* ── Win Rate Card ── */}
                        <div className="bg-linear-to-b from-white/5 to-transparent border border-white/5 rounded-2xl p-6 text-center">
                            <p className="text-white/40 text-[11px] uppercase tracking-[0.2em] mb-1">Taux de victoire</p>
                            <p className="text-5xl font-black text-white tabular-nums">
                                {aggregateData.winRate}<span className="text-2xl text-white/40 ml-1">%</span>
                            </p>
                        </div>

                        {/* ── Adresse ── */}
                        <div className="bg-white/3 border border-white/5 rounded-2xl p-5 space-y-5">
                            <h3 className="text-white/40 text-[11px] uppercase tracking-widest font-bold">Précision au tir</h3>
                            {SHOOTING_FIELDS.map((field) => (
                                <ShootingBar
                                    key={field.made}
                                    label={field.label}
                                    made={aggregateData.totals[field.made]}
                                    attempted={aggregateData.totals[field.att]}
                                />
                            ))}
                        </div>

                        {/* ── Stats de Jeu (Moyennes) ── */}
                        <div className="bg-white/3 border border-white/5 rounded-2xl p-5">
                            <h3 className="text-white/40 text-[11px] uppercase tracking-widest font-bold mb-3">Impact sur le terrain</h3>
                            {GAME_FIELDS.map((field) => (
                                <GameStatRow
                                    key={field.key}
                                    {...field}
                                    value={aggregateData.totals[field.key]}
                                    avg={(aggregateData.totals[field.key] / aggregateData.matchCount).toFixed(1)}
                                />
                            ))}
                        </div>

                        <div className="space-y-4">
                            <h3 className="text-white/40 text-[11px] uppercase tracking-widest font-bold ml-1">
                                Détail par compétition
                            </h3>
                            {statsByTournament.map((tStat) => (
                                <TournamentStatRow
                                    key={tStat.tournament?.id || tStat.tournament?.['@id']}
                                    stat={tStat}
                                />
                            ))}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default PlayerStats;