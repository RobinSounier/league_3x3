import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useAuthContext } from "../../../contexts/AuthContext.jsx";
import { fetchTeamsByClub } from "../../../store/Team/TeamSlice.jsx";
import TeamModal from "./UI/TeamModal.jsx";


const ClubTeamsAdmin = ({ clubId }) => {
    const dispatch = useDispatch();
    const { token } = useAuthContext();
    const { teams = [], loading } = useSelector((state) => state.team);
    const [selectedTeam, setSelectedTeam] = useState(null);

    useEffect(() => {
        void dispatch(fetchTeamsByClub(clubId, token));
    }, [dispatch, clubId, token]);

    if (loading) return <p className="text-white/40 text-sm">Chargement des équipes...</p>;
    if (!teams.length) return <p className="text-white/40 text-sm italic">Aucune équipe pour ce club.</p>;

    return (
        <>
            <div className="flex flex-col gap-3 bg-white/5 border border-white/10 rounded-2xl p-6">
                <h2 className="text-base font-medium text-white ">Équipes inscrites</h2>
                {teams.map((team) => {
                    const playerCount = team.players?.length ?? 0;
                    const isFull = playerCount >= 3;

                    return (
                        <div
                            key={team.id}
                            className="flex items-center justify-between bg-white/5 border border-white/10 rounded-xl px-5 py-4"
                        >
                            <div className="flex items-center gap-3">
                                {team.color && (
                                    <div
                                        className="w-3 h-3 rounded-full"
                                        style={{ backgroundColor: team.color }}
                                    />
                                )}
                                <div>
                                    <p className="text-sm font-medium text-white">{team.name}</p>
                                    <p className="text-xs text-white/40 mt-0.5">
                                        {playerCount}/3 joueurs
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <span className={`text-xs px-2 py-0.5 rounded-full font-medium
                                    ${isFull
                                    ? 'bg-green-500/15 text-green-400'
                                    : 'bg-amber-500/15 text-amber-400'
                                }`}
                                >
                                    {isFull ? 'Complète' : 'Incomplète'}
                                </span>
                                <button
                                    onClick={() => setSelectedTeam(team)}
                                    className="text-xs border border-white/10 text-white/60 hover:text-white hover:border-white/30 px-3 py-1.5 rounded-lg transition-all"
                                >
                                    Gérer
                                </button>
                            </div>
                        </div>
                    );
                })}
            </div>

            {selectedTeam && (
                <TeamModal
                    team={selectedTeam}
                    onClose={() => setSelectedTeam(null)}
                />
            )}
        </>
    );
};

export default ClubTeamsAdmin;