import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { API_URL } from '../../constants/apiConstants.js';

const ClubTeams = ({ teamIris }) => {
    const [teams, setTeams] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!teamIris?.length) {
            setLoading(false);
            return;
        }

        const token = localStorage.getItem('token');

        const fetchAll = async () => {
            try {
                const results = await Promise.all(
                    teamIris.map((iri) => {
                        const id = iri.split('/').pop();
                        return axios.get(`${API_URL}/teams/${id}`, {
                            headers: { Authorization: `Bearer ${token}` }
                        }).then(r => r.data);
                    })
                );
                setTeams(results);
            } catch (err) {
                console.error('Erreur chargement équipes:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchAll();
    }, [teamIris]);

    return (
        <div className="bg-zinc-900 rounded-2xl p-5 border border-zinc-800">
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-zinc-100 font-bold text-base uppercase tracking-wider">
                    Équipes
                </h2>
                <span className="text-zinc-400 text-sm font-mono">
                    {teams.length}
                </span>
            </div>

            {loading ? (
                <div className="space-y-2">
                    {Array.from({ length: 3 }).map((_, i) => (
                        <div key={i} className="h-12 rounded-xl bg-zinc-800 animate-pulse" />
                    ))}
                </div>
            ) : teams.length === 0 ? (
                <p className="text-zinc-600 text-sm text-center py-4">Aucune équipe enregistrée</p>
            ) : (
                <div className="flex flex-col gap-2">
                    {teams.map((team) => (
                        <div key={team.id} className="flex items-center gap-3 px-4 py-3 bg-zinc-800/50 rounded-xl border border-zinc-700/50">
                            <span className="text-zinc-100 text-sm font-semibold">{team.name}</span>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default ClubTeams;