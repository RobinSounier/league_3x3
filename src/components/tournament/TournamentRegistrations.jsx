import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { API_URL } from '../../constants/apiConstants.js';

const TOTAL_SLOTS = 16;

const RegistrationCard = ({ registration, index }) => {
    if (!registration) {
        // Slot vide
        return (
            <div className="flex items-center gap-3 p-3 rounded-xl border border-dashed border-zinc-800 opacity-40">
                <div className="w-8 h-8 rounded-lg bg-zinc-800 flex items-center justify-center text-zinc-600 text-xs font-bold">
                    {index + 1}
                </div>
                <span className="text-zinc-600 text-sm italic">Place disponible</span>
            </div>
        );
    }

    return (
        <div className="flex items-center gap-3 p-3 rounded-xl bg-zinc-800/50 border border-zinc-700/50 hover:border-orange-500/30 transition-colors duration-200">
            <div className="w-8 h-8 rounded-lg bg-orange-500/20 flex items-center justify-center text-orange-400 text-xs font-bold shrink-0">
                {index + 1}
            </div>
            <div className="flex-1 min-w-0">
                <p className="text-zinc-100 text-sm font-semibold truncate">
                    {registration.team?.name ?? `Équipe #${index + 1}`}
                </p>
                {registration.team?.club && (
                    <p className="text-zinc-500 text-xs truncate">{registration.team.club}</p>
                )}
            </div>
            <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${
                registration.status === 'validee'
                    ? 'bg-emerald-500/15 text-emerald-400'
                    : 'bg-yellow-500/15 text-yellow-400'
            }`}>
                {registration.status === 'validee' ? 'Validée' : 'En attente'}
            </span>
        </div>
    );
};

const TournamentRegistrations = ({ registrationIds }) => {
    const [registrations, setRegistrations] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!registrationIds?.length) {
            setLoading(false);
            return;
        }

        const token = localStorage.getItem('token');

        const fetchAll = async () => {
            try {
                const results = await Promise.all(
                    registrationIds.map((iri) => {
                        // iri = "/api/tournament_registrations/1" → on extrait l'id
                        const id = iri.split('/').pop();
                        return axios.get(`${API_URL}/tournament_registrations/${id}`, {
                            headers: { Authorization: `Bearer ${token}` }
                        }).then(r => r.data);
                    })
                );
                setRegistrations(results);
            } catch (err) {
                console.error('Erreur chargement inscriptions:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchAll();
    }, [registrationIds]);

    // On construit un tableau de 16 slots
    const slots = Array.from({ length: TOTAL_SLOTS }, (_, i) => registrations[i] ?? null);

    return (
        <div className="bg-zinc-900 rounded-2xl p-5 border border-zinc-800">
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-zinc-100 font-bold text-base uppercase tracking-wider">
                    Équipes inscrites
                </h2>
                <span className="text-zinc-400 text-sm font-mono">
                    {registrations.length}
                    <span className="text-zinc-600">/16</span>
                </span>
            </div>

            {loading ? (
                <div className="space-y-2">
                    {Array.from({ length: 4 }).map((_, i) => (
                        <div key={i} className="h-12 rounded-xl bg-zinc-800 animate-pulse" />
                    ))}
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {slots.map((reg, i) => (
                        <RegistrationCard key={i} registration={reg} index={i} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default TournamentRegistrations;