import React, { useEffect, useState } from 'react';
import { API_ROOT, API_URL } from "../../constants/apiConstants.js";
import axios from "axios";

const RegistrationCard = ({ registration, index, isOwner, onStatusChange }) => {
    const [teamData, setTeamData] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isUpdating, setIsUpdating] = useState(false);

    useEffect(() => {
        if (!registration?.team || typeof registration.team !== 'string') {
            setTeamData(registration?.team || null);
            setIsLoading(false);
            return;
        }

        const fetchTeam = async () => {
            try {
                const { data } = await axios.get(`${API_ROOT}${registration.team}`, {
                    headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
                });
                setTeamData(data);
            } catch (err) {
                console.error('Erreur chargement team:', err);
            } finally {
                setIsLoading(false);
            }
        };

        fetchTeam();
    }, [registration?.team]);

    const handleStatusChange = async (newStatus) => {
        setIsUpdating(true);
        try {
            await axios.patch(`${API_URL}/tournament_registrations/${registration.id}`, {
                status: newStatus,
            }, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`,
                    'Content-Type': 'application/merge-patch+json',
                }
            });
            if (onStatusChange) onStatusChange();
        } catch (err) {
            console.error('Erreur changement statut:', err.response?.data);
        } finally {
            setIsUpdating(false);
        }
    };

    if (!registration) {
        return (
            <div className="flex items-center gap-3 p-3 rounded-xl border border-dashed border-zinc-800 opacity-40">
                <div className="w-8 h-8 rounded-lg bg-zinc-800 flex items-center justify-center text-zinc-600 text-xs font-bold">
                    {index + 1}
                </div>
                <span className="text-zinc-600 text-sm italic">Place disponible</span>
            </div>
        );
    }

    if (isLoading) {
        return (
            <div className="flex items-center gap-3 p-3 rounded-xl bg-zinc-800/50 border border-zinc-700/50 animate-pulse">
                <div className="w-8 h-8 rounded-lg bg-zinc-700" />
                <div className="flex-1 space-y-2">
                    <div className="h-4 bg-zinc-700 rounded w-3/4" />
                    <div className="h-3 bg-zinc-700 rounded w-1/2" />
                </div>
                <div className="h-5 w-16 bg-zinc-700 rounded-full" />
            </div>
        );
    }

    return (
        <div className="group relative flex items-center gap-3 p-3 rounded-xl bg-zinc-800/50 border border-zinc-700/50 hover:border-orange-500/30 transition-colors duration-200">
            <div className="w-8 h-8 rounded-lg bg-orange-500/20 flex items-center justify-center text-orange-400 text-xs font-bold shrink-0">
                {index + 1}
            </div>
            <div className="flex-1 min-w-0">
                <p className="text-zinc-100 text-sm font-semibold truncate">
                    {teamData?.name ?? `Équipe #${index + 1}`}
                </p>
                {teamData?.club?.name && (
                    <p className="text-zinc-500 text-xs truncate">{teamData.club.name}</p>
                )}
            </div>

            {/* Badge statut — visible par défaut, caché au hover si owner */}
            <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${
                isOwner && registration.status !== 'validee' && registration.status !== 'refusee' ? 'group-hover:hidden' : ''
            } ${
                registration.status === 'validee'
                    ? 'bg-emerald-500/15 text-emerald-400'
                    : registration.status === 'refusee'
                        ? 'bg-red-500/15 text-red-400'
                        : 'bg-yellow-500/15 text-yellow-400'
            }`}>
                {registration.status === 'validee' ? 'Validée' : registration.status === 'refusee' ? 'Refusée' : 'En attente'}
            </span>

            {/* Boutons valider/refuser — visibles au hover uniquement pour le owner */}
            {isOwner && registration.status !== 'validee' && registration.status !== 'refusee' && (
                <div className="hidden group-hover:flex items-center gap-1">
                    {isUpdating ? (
                        <span className="text-xs text-zinc-400">...</span>
                    ) : (
                        <>
                            <button
                                onClick={() => handleStatusChange('validee')}
                                className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30 border border-emerald-500/30 flex items-center justify-center transition-all"
                                title="Valider"
                            >
                                ✓
                            </button>
                            <button
                                onClick={() => handleStatusChange('refusee')}
                                className="w-7 h-7 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30 border border-red-500/30 flex items-center justify-center transition-all"
                                title="Refuser"
                            >
                                ✕
                            </button>
                        </>
                    )}
                </div>
            )}
        </div>
    );
};

export default RegistrationCard;