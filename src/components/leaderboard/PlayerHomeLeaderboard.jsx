import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPlayerStats, selectTopN, selectLoading } from '../../store/PlayerStat/playerStatSlice.jsx'

const winRate = (wins, matchesPlayed) => {
    if (!matchesPlayed || matchesPlayed === 0) return 0;
    return ((wins / matchesPlayed) * 100).toFixed(1);
};

const PlayerHomeLeaderboard = () => {
    const dispatch = useDispatch();
    const top5 = useSelector(selectTopN(5));
    const loading = useSelector(selectLoading);

    useEffect(() => {
        dispatch(fetchPlayerStats());
    }, [dispatch]);

    return (
        <div className="p-6 text-white">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold">🏆 Meilleurs joueurs</h2>
            </div>

            {loading ? (
                <div className="text-white/40 text-center py-10">Chargement...</div>
            ) : top5.length === 0 ? (
                <div className="text-white/40 text-center py-10">Aucun joueur trouvé</div>
            ) : (
                <div className="flex flex-col gap-3">
                    {top5.map((stat, i) => {
                        const rate = winRate(stat.wins, stat.matchesPlayed);
                        const rank = i + 1;
                        const medals = { 1: '🥇', 2: '🥈', 3: '🥉' };

                        return (
                            <div
                                key={stat.id}
                                className={`flex items-center gap-4 px-4 py-3 rounded-2xl border transition-all duration-150
                                    ${rank === 1
                                    ? 'bg-yellow-500/10 border-yellow-500/30'
                                    : 'bg-[#1e1e1e] border-white/5 hover:bg-white/5'
                                }`}
                            >
                                {/* Rang */}
                                <span className="w-8 text-lg font-bold text-center">
                                    {medals[rank] ?? `#${rank}`}
                                </span>

                                {/* Avatar initiales */}
                                <div className="w-10 h-10 rounded-full bg-blue-800 flex items-center justify-center font-bold text-sm flex-shrink-0">
                                    {stat.user?.firstName?.[0]?.toUpperCase() ?? '?'}
                                </div>

                                {/* Nom + V/D */}
                                <div className="flex-1 min-w-0">
                                    <p className="font-bold truncate">
                                        {stat.user?.firstName} {stat.user?.lastName}
                                    </p>
                                    <p className="text-white/30 text-xs">
                                        {stat.wins}V · {stat.losses}D · {stat.matchesPlayed} matchs
                                    </p>
                                </div>

                                {/* Win rate */}
                                <div className="flex flex-col items-end gap-1">
                                    <span className={`font-bold text-base ${rate >= 70 ? 'text-green-400' : rate >= 50 ? 'text-blue-400' : 'text-red-400'}`}>
                                        {rate}%
                                    </span>
                                    <div className="w-16 h-1.5 bg-white/10 rounded-full overflow-hidden">
                                        <div
                                            className={`h-full rounded-full ${rate >= 70 ? 'bg-green-400' : rate >= 50 ? 'bg-blue-400' : 'bg-red-400'}`}
                                            style={{ width: `${rate}%` }}
                                        />
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
};

export default PlayerHomeLeaderboard;