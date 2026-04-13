// components/tournament/bracket/TournamentBracket.jsx
import React, { useEffect, useState, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchGamesByTournament, generateBracket, updateGameScore } from '../../store/Game/GameSlice.jsx';
import ButtonLoader from '../loader/ButtonLoader.jsx';
import ScoreModal from "./utils/ScoreModal.jsx";
import MatchCard from "./utils/MatchCard.jsx";
import {submitPlayerStats} from "../../store/PlayerStat/playerStatSlice.jsx";

const ROUNDS = [
    { key: 'huitieme', label: 'Huitièmes', count: 8 },
    { key: 'quart', label: 'Quarts', count: 4 },
    { key: 'demi', label: 'Demis', count: 2 },
    { key: 'finale', label: 'Finale', count: 1 },
];

const TournamentBracket = ({ tournament, isOwner }) => {
    const dispatch = useDispatch();
    const { games, loading } = useSelector((state) => state.game);
    const [selectedGame, setSelectedGame] = useState(null);
    const [generateError, setGenerateError] = useState('');

    useEffect(() => {
        if (tournament?.id) {
            dispatch(fetchGamesByTournament(tournament.id));
        }
    }, [dispatch, tournament?.id]);

    const getTeamFromIri = (iri) => {
        if (!iri || !tournament?.tournamentRegistrations) return null;

        const registration = tournament.tournamentRegistrations.find(reg => {
            const teamId = reg.team?.id?.toString();
            return iri.endsWith(`/${teamId}`);
        });

        return registration ? registration.team : null;
    };

    const handleGenerate = async () => {
        setGenerateError('');
        try {
            await dispatch(generateBracket(tournament.id));
        } catch (err) {
            setGenerateError(err.response?.data?.message || 'Erreur lors de la génération');
        }
    };

    const handleScoreSubmit = async (gameId, scoreHome, scoreAway, scheduledAt) => {
        await dispatch(updateGameScore(gameId, scoreHome, scoreAway, scheduledAt, tournament.id));
        setSelectedGame(null);
    };

    const handleSubmitStats = async (statData) => {
        await dispatch(submitPlayerStats(statData));
    };

    const gamesByRound = useMemo(() => {
        const organized = {};
        ROUNDS.forEach(({ key }) => {
            organized[key] = games
                .filter((g) => g.round === key)
                .sort((a, b) => a.matchOrder - b.matchOrder);
        });
        return organized;
    }, [games]);

    if (loading && games.length === 0) {
        return (
            <div className="bg-zinc-900 rounded-2xl p-5 border border-zinc-800">
                <div className="flex justify-center py-20"><ButtonLoader /></div>
            </div>
        );
    }


    if (games.length === 0) {
        return (
            <div className="bg-zinc-900 rounded-2xl p-6 border border-zinc-800 text-center">
                <h2 className="text-zinc-100 font-bold text-base uppercase tracking-wider mb-4">Bracket</h2>
                {isOwner ? (
                    <>
                        <p className="text-zinc-400 text-sm mb-4">Le bracket n'a pas encore été généré.</p>
                        {generateError && <p className="text-red-400 text-xs mb-3">{generateError}</p>}
                        <button
                            onClick={handleGenerate}
                            className="text-sm bg-green-500/20 text-green-400 hover:bg-green-500/30 border border-green-500/30 px-6 py-2.5 rounded-xl transition-all font-medium"
                        >
                            Générer le bracket
                        </button>
                    </>
                ) : (
                    <p className="text-zinc-500 text-sm italic">Le bracket sera bientôt disponible.</p>
                )}
            </div>
        );
    }

    const finale = gamesByRound['finale']?.[0];
    const champion = finale?.winner;

    return (
        <div className="bg-zinc-900 rounded-2xl p-5 border border-zinc-800">
            <h2 className="text-zinc-100 font-bold text-base uppercase tracking-wider mb-6 text-center">
                Bracket
            </h2>

            {champion && (
                <div className="text-center mb-6 p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-xl max-w-sm mx-auto">
                    <p className="text-yellow-400 text-xs uppercase tracking-widest mb-1">Vainqueur</p>
                    <p className="text-white font-bold text-lg">
                        {getTeamFromIri(champion)?.name || "Champion"}
                    </p>
                </div>
            )}

            <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide">
                {ROUNDS.map(({ key, label }) => (
                    <div key={key} className="flex flex-col gap-4 min-w-50">
                        <h3 className="text-zinc-500 text-[10px] uppercase tracking-[0.2em] text-center font-bold mb-2">
                            {label}
                        </h3>
                        <div className="flex flex-col gap-4 justify-around flex-1">
                            {gamesByRound[key]?.map((game) => (
                                <MatchCard
                                    key={game.id}
                                    game={game}
                                    isOwner={isOwner}
                                    onClickScore={() => isOwner && setSelectedGame(game)}
                                    teamHomeName={getTeamFromIri(game.teamHome)?.name}
                                    teamAwayName={getTeamFromIri(game.teamAway)?.name}
                                />
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            {selectedGame && (
                <ScoreModal
                    game={selectedGame}
                    onSubmit={handleScoreSubmit}
                    onSubmitStats={handleSubmitStats}
                    onClose={() => setSelectedGame(null)}
                    teamHomeName={getTeamFromIri(selectedGame.teamHome)?.name}
                    teamAwayName={getTeamFromIri(selectedGame.teamAway)?.name}
                />
            )}
        </div>
    );
};

export default TournamentBracket;