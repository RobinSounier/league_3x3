import React from 'react';

const TournamentStatRow = ({ stat }) => {

    const calculatePct = (made, att) => (att > 0 ? ((made / att) * 100).toFixed(1) : "0.0");

    return (
        <div className="bg-white/3 border border-white/5 rounded-xl p-4 transition-colors hover:bg-white/5">
            <div className="flex justify-between items-start mb-3">
                <div>
                    <p className="text-white font-semibold text-sm">{stat.tournament?.name ?? 'Tournoi'}</p>
                    <p className="text-white/30 text-xs">{stat.category?.label ?? '—'}</p>
                </div>
                <div className="text-right">
                    <p className="text-green-400 font-bold text-lg tabular-nums">{stat.pointsScored} pts</p>
                    <p className="text-white/30 text-[10px] uppercase">{stat.matchesPlayed} match(s)</p>
                </div>
            </div>
            <div className="grid grid-cols-3 gap-y-2 gap-x-4 pt-3 border-t border-white/5 text-[11px] text-white/50">
                <div className="flex justify-between"><span>W/L</span> <span className="text-white"> {stat.wins} - {stat.losses}</span></div>
                <div className="flex justify-between"><span>2PT</span> <span className="text-white">{calculatePct(stat.twoPointsMade, stat.twoPointsAttempted)}%</span></div>
                <div className="flex justify-between"><span>REB</span> <span className="text-white">{stat.rebounds}</span></div>
                <div className="flex justify-between"><span>AST</span> <span className="text-white">{stat.assists}</span></div>
                <div className="flex justify-between"><span>STL</span> <span className="text-white">{stat.steals}</span></div>
                <div className="flex justify-between"><span>BLK</span> <span className="text-white">{stat.blocks}</span></div>
            </div>
        </div>
    )
};


export default TournamentStatRow;