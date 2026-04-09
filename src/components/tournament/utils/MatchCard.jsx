// components/tournament/bracket/utils/MatchCard.jsx
import React from 'react';

const MatchCard = ({ game, isOwner, onClickScore, teamHomeName, teamAwayName }) => {
    const isFinished = game.status === 'termine';
    const hasTeams = game.teamHome && game.teamAway;

    // Helper pour savoir si une équipe a gagné (gère le format IRI ou Objet)
    const isWinner = (teamIri) => {
        if (!game.winner || !teamIri) return false;
        const winnerId = typeof game.winner === 'string' ? game.winner : `/api/teams/${game.winner.id}`;
        const teamId = typeof teamIri === 'string' ? teamIri : `/api/teams/${teamIri.id}`;
        return winnerId === teamId;
    };

    return (
        <div
            onClick={() => isOwner && hasTeams && !isFinished && onClickScore(game)}
            className={`rounded-xl border p-3 text-xs transition-all duration-200 ${
                isFinished
                    ? 'bg-zinc-800/50 border-zinc-700/50'
                    : hasTeams && isOwner
                        ? 'bg-zinc-800/80 border-zinc-700 hover:border-orange-500/50 cursor-pointer shadow-lg'
                        : 'bg-zinc-900/30 border-zinc-800 opacity-50'
            }`}
        >
            {/* Équipe Domicile */}
            <div className={`flex justify-between items-center py-1 ${
                isFinished && isWinner(game.teamHome) ? 'text-emerald-400 font-bold' : 'text-zinc-300'
            }`}>
                <span className="truncate pr-2">
                    {teamHomeName || (game.teamHome ? "Chargement..." : "À déterminer")}
                </span>
                {isFinished && <span className="font-mono">{game.scoreHome}</span>}
            </div>

            <div className="h-px bg-white/5 my-1" />

            {/* Équipe Extérieur */}
            <div className={`flex justify-between items-center py-1 ${
                isFinished && isWinner(game.teamAway) ? 'text-emerald-400 font-bold' : 'text-zinc-300'
            }`}>
                <span className="truncate pr-2">
                    {teamAwayName || (game.teamAway ? "Chargement..." : "À déterminer")}
                </span>
                {isFinished && <span className="font-mono">{game.scoreAway}</span>}
            </div>

            {/* Date/Heure du match */}
            {game.scheduledAt && !isFinished && (
                <p className="text-zinc-500 text-[9px] mt-2 text-center uppercase tracking-tighter">
                    {new Date(game.scheduledAt).toLocaleDateString('fr-FR', {
                        day: 'numeric',
                        month: 'short',
                        hour: '2-digit',
                        minute: '2-digit'
                    })}
                </p>
            )}
        </div>
    );
};

export default MatchCard;