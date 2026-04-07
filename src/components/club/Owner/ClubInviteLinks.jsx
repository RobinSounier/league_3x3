import React, { useState, useEffect } from 'react';
import { API_ROOT } from "../../../constants/apiConstants.js";
import axios from "axios";

const ClubInviteLinks = ({ clubId, teams }) => {
    const [message, setMessage] = useState({});
    const [teamsData, setTeamsData] = useState([]);

    useEffect(() => {
        const fetchTeams = async () => {
            const token = localStorage.getItem('token');
            const results = await Promise.all(
                teams.map(async (iri) => {
                    const { data } = await axios.get(`${API_ROOT}${iri}`, {
                        headers: { Authorization: `Bearer ${token}` }
                    });
                    return data;
                })
            );
            setTeamsData(results);
        };

        if (teams.length > 0) fetchTeams();
    }, [teams]);

    const generateInviteLink = async (team) => {
        setMessage((prev) => ({ ...prev, [team.id]: null }));

        try {
            const { data } = await axios.post(`${API_ROOT}/api/invitations/generate`,
                { teamId: team.id, clubId },
                { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
            );

            await navigator.clipboard.writeText(data.link);
            setMessage((prev) => ({ ...prev, [team.id]: { type: 'success', text: 'Lien copié !' } }));
        } catch (err) {
            const errorMsg = err.response?.data?.message || 'Une erreur est survenue';
            setMessage((prev) => ({ ...prev, [team.id]: { type: 'error', text: errorMsg } }));
        }
    };

    if (!teamsData.length) return <p className="text-white/40 text-sm">Chargement des équipes...</p>;

    return (
        <div className="flex flex-col gap-3">
            {teamsData.map((team) => {
                const msg = message[team.id];

                return (
                    <div key={team.id} className="flex flex-col gap-2 bg-white/5 border border-white/10 rounded-xl px-5 py-4">
                        <div className="flex items-center justify-between">
                            <span className="text-white text-sm font-medium">{team.name}</span>
                            <button
                                onClick={() => generateInviteLink(team)}
                                className="text-xs border border-white/10 text-white/60 hover:text-white hover:border-white/30 px-3 py-1.5 rounded-lg transition-all"
                            >
                                🔗 Copier le lien
                            </button>
                        </div>
                        {msg && (
                            <p className={`text-xs ${msg.type === 'error' ? 'text-red-400' : 'text-green-400'}`}>
                                {msg.text}
                            </p>
                        )}
                    </div>
                );
            })}
        </div>
    );
};

export default ClubInviteLinks;