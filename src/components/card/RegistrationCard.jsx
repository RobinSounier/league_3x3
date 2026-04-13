import React, { useState } from 'react';
import { API_URL } from "../../constants/apiConstants.js";
import axios from "axios";

const RegistrationCard = ({ registration, index, isOwner, onStatusChange }) => {
    const [isUpdating, setIsUpdating] = useState(false);

    // Pas de registration = slot vide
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

    // On récupère les données directement de l'objet (merci le Query Builder PHP !)
    const teamData = registration.team;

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


    return (
        <div className="group relative flex items-center gap-3 p-3 rounded-xl bg-zinc-800/50 border border-zinc-700/50 hover:border-orange-500/30 transition-colors duration-200">
            <div className="w-8 h-8 rounded-lg bg-orange-500/20 flex items-center justify-center text-orange-400 text-xs font-bold shrink-0">
                {index + 1}
            </div>

            <div className="flex-1 min-w-0">
                <p className="text-zinc-100 text-sm font-semibold truncate">
                    {teamData?.name ?? `Équipe #${registration.id}`}
                </p>
                <p className="text-zinc-500 text-xs truncate">
                    {registration.category?.name || "Catégorie"}
                </p>
            </div>

            {/* Badge statut */}
            <span className={`text-xs px-2 py-0.5 rounded-full font-semibold transition-opacity ${
                isUpdating ? 'opacity-20' : 'opacity-100'
            } ${
                registration.status === 'validee'
                    ? 'bg-emerald-500/15 text-emerald-400'
                    : registration.status === 'refusee'
                        ? 'bg-red-500/15 text-red-400'
                        : 'bg-yellow-500/15 text-yellow-400'
            }`}>
                {registration.status === 'validee' ? 'Validée' : registration.status === 'refusee' ? 'Refusée' : 'En attente'}
            </span>

            {/* Boutons d'action pour le propriétaire */}
            {isOwner && registration.status === 'en_attente' && (
                <div className="flex items-center gap-1">
                    <button
                        disabled={isUpdating}
                        onClick={() => handleStatusChange('validee')}
                        className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30 border border-emerald-500/30 flex items-center justify-center transition-all disabled:opacity-50"
                    >
                        ✓
                    </button>
                    <button
                        disabled={isUpdating}
                        onClick={() => handleStatusChange('refusee')}
                        className="w-7 h-7 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30 border border-red-500/30 flex items-center justify-center transition-all disabled:opacity-50"
                    >
                        ✕
                    </button>
                </div>
            )}
        </div>
    );
};

export default RegistrationCard;