import React, { useMemo } from 'react';
import { useDispatch } from "react-redux";
import RegistrationCard from "../card/RegistrationCard.jsx";
import { fetchTournamentDetails } from "../../store/tournament/tournamentSlice.jsx";

const TOTAL_SLOTS = 16;

const TournamentRegistrations = ({ tournament, isOwner }) => {
    const dispatch = useDispatch();

    // On récupère les inscriptions directement depuis l'objet tournoi
    // Elles sont déjà filtrées et triées par ton PHP !
    const registrations = tournament.tournamentRegistrations || [];

    // On rafraîchit TOUT le tournoi quand un statut change
    const handleStatusChange = () => {
        dispatch(fetchTournamentDetails(tournament.id));
    };

    const slots = useMemo(() => {
        // Le filtrage 'refusee' est déjà fait par le PHP, mais on assure ici
        const active = registrations.filter(r => r.status !== 'refusee');
        return Array.from({ length: TOTAL_SLOTS }, (_, i) => active[i] ?? null);
    }, [registrations]);

    return (
        <div className="bg-zinc-900 rounded-2xl p-5 border border-zinc-800">
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-zinc-100 font-bold text-base uppercase tracking-wider">
                    Équipes inscrites
                </h2>
                <span className="text-zinc-400 text-sm font-mono">
                    {registrations.filter(r => r.status === 'validee').length}
                    <span className="text-zinc-600">/{TOTAL_SLOTS}</span>
                </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {slots.map((reg, i) => (
                    <RegistrationCard
                        key={reg?.id || `empty-${i}`}
                        registration={reg}
                        index={i}
                        // On passe isOwner si besoin, ou on le calcule dans le parent
                        isOwner={isOwner}
                        onStatusChange={handleStatusChange}
                    />
                ))}
            </div>
        </div>
    );
};

export default TournamentRegistrations;