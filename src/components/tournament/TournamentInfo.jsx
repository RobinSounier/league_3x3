import React, {useEffect, useState} from 'react';
import InfoRow from "./utils/InfoRow.jsx";
import { useAuthContext } from "../../contexts/AuthContext.jsx";
import {API_ROOT, API_URL} from "../../constants/apiConstants.js";
import axios from "axios";
import ButtonLoader from "../loader/ButtonLoader.jsx";
import RegisterTeamModal from "./register/RegisterTeamModal.jsx";
import {useDispatch} from "react-redux";
import {fetchTournamentRegistrations, updateTournamentStatus} from "../../store/tournament/tournamentSlice.jsx";

const StatusBadge = ({ status }) => {
    const styles = {
        ouvert: 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30',
        valide: 'bg-blue-500/15 text-blue-400 border border-blue-500/30',
        ferme: 'bg-red-500/15 text-red-400 border border-red-500/30',
        termine: 'bg-zinc-500/15 text-zinc-400 border border-zinc-500/30',
        annule: 'bg-red-500/15 text-red-400 border border-red-500/30',
        en_attente: 'bg-yellow-500/15 text-yellow-400 border border-yellow-500/30',
    };
    const labels = {
        ouvert: 'Inscriptions ouvertes',
        valide: 'Validé',
        ferme: 'Inscriptions fermées',
        termine: 'Terminé',
        annule: 'Annulé',
        en_attente: 'En attente',
    };
    return (
        <span className={`px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest ${styles[status] || styles.ferme}`}>
            {labels[status] || status}
        </span>
    );
};

const TournamentInfo = ({ tournament }) => {
    const dispatch = useDispatch();
    const { roles } = useAuthContext();
    const isAdmin = roles?.includes('ROLE_ADMIN');
    const isPresident = roles?.includes('ROLE_PRESIDENT');
    const [showRegisterModal, setShowRegisterModal] = useState(false);

    const [isLoading, setIsLoading] = useState(false);
    const [registrations, setRegistrations] = useState([]);

    // 1. Gestion du statut via le Slice
    const handleStatusChange = async (newStatus) => {
        setIsLoading(true);
        try {
            await dispatch(updateTournamentStatus(tournament.id, newStatus));
            // Plus besoin de onStatusChange() manuel si le slice met à jour le state global
        } finally {
            setIsLoading(false);
        }
    };


    const fmt = (dateStr) =>
        new Date(dateStr).toLocaleDateString('fr-FR', {
            day: 'numeric', month: 'long', year: 'numeric'

        });


    const  registrationsCount= tournament?.tournamentRegistrations.filter((r) => r.status !== 'refusee').length ?? 0;

    const placesLeft = Math.max(0, 16 - registrationsCount);
    const fillPercent = Math.min(100, (registrationsCount / 16) * 100);



    return (
        <div className="space-y-4">
            <div className="bg-zinc-900 rounded-2xl p-6 border border-zinc-800">
                <div className="flex items-start justify-between gap-4 mb-4">
                    <div>
                        <p className="text-orange-400 text-xs font-bold uppercase tracking-widest mb-1">Tournoi</p>
                        <h1 className="text-zinc-100 text-2xl font-black leading-tight">{tournament.name}</h1>
                    </div>
                    <StatusBadge status={tournament.status} />
                </div>
                <p className="text-zinc-400 text-sm leading-relaxed">{tournament.description}</p>
            </div>

            <div className="bg-zinc-900 rounded-2xl p-5 border border-zinc-800">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-zinc-400 text-xs uppercase tracking-wider font-semibold">Places</span>
                    <span className="text-zinc-100 text-sm font-bold">
                        {registrationsCount} <span className="text-zinc-600">/ 16</span>
                    </span>
                </div>
                <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
                    <div
                        className="h-full rounded-full transition-all duration-700"
                        style={{
                            width: `${fillPercent}%`,
                            background: fillPercent >= 100 ? '#ef4444' : fillPercent >= 70 ? '#f97316' : '#10b981'
                        }}
                    />
                </div>
                <p className="text-zinc-500 text-xs mt-2">
                    {placesLeft > 0 ? `${placesLeft} place${placesLeft > 1 ? 's' : ''} restante${placesLeft > 1 ? 's' : ''}` : 'Complet'}
                </p>
            </div>

            <div className="bg-zinc-900 rounded-2xl px-5 border border-zinc-800">
                <InfoRow icon="📅" label="Date de début" value={fmt(tournament.startDate)} />
                <InfoRow icon="🏁" label="Date de fin" value={fmt(tournament.endDate)} />
                <InfoRow icon="⏰" label="Clôture inscriptions" value={fmt(tournament.registrationDeadline)} />
                <InfoRow icon="📍" label="Adresse" value={`${tournament.address}, ${tournament.city} ${tournament.postalClub}`} />
                <InfoRow icon="✉️" label="Contact" value={tournament.contactEmail} />
            </div>

            {isPresident && (tournament.status === "ouvert" || tournament.status === "valide") && (
                <div className="px-5">
                    <button
                        className="main-button"
                        type="button"
                        onClick={() => {
                            setShowRegisterModal(true);
                        }}
                    >
                        Inscrire une équipe
                    </button>
                </div>
            )}

            {isAdmin && tournament.status === "en_attente" && (
                <div className="px-5 flex flex-col gap-3">
                    {isLoading ? (
                        <div className="flex justify-center py-3">
                            <ButtonLoader />
                        </div>
                    ) : (
                        <>
                            <button
                                type="button"
                                onClick={() => {
                                    if (confirm("Voulez-vous valider ce tournoi ?")) {
                                        handleStatusChange('ouvert');
                                    }
                                }}
                                className="w-full text-sm bg-green-500/20 text-green-400 hover:bg-green-500/30 border border-green-500/30 py-3 rounded-xl transition-all font-medium"
                            >
                                Valider le tournoi
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    if (confirm("Voulez-vous refuser ce tournoi ?")) {
                                        handleStatusChange('annule');
                                    }
                                }}
                                className="w-full text-sm bg-red-500/20 text-red-400 hover:bg-red-500/30 border border-red-500/30 py-3 rounded-xl transition-all font-medium"
                            >
                                Refuser le tournoi
                            </button>
                        </>
                    )}
                </div>
            )}
            {showRegisterModal && (
                <RegisterTeamModal
                    tournament={tournament}
                    onClose={() => setShowRegisterModal(false)}
                    onRegistered={handleStatusChange}
                />
            )}
        </div>
    );
};

export default TournamentInfo;