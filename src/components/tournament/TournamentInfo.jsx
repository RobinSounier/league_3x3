import React from 'react';
import InfoRow from "./utils/InfoRow.jsx";
import {useAuthContext} from "../../contexts/AuthContext.jsx";
import ButtonLoader from "../loader/ButtonLoader.jsx";

const StatusBadge = ({ status }) => {
    const styles = {
        ouvert: 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30',
        valide: 'bg-blue-500/15 text-blue-400 border border-blue-500/30',
        ferme: 'bg-red-500/15 text-red-400 border border-red-500/30',
        termine: 'bg-zinc-500/15 text-zinc-400 border border-zinc-500/30',
    };
    const labels = {
        ouvert: 'Inscriptions ouvertes',
        valide: 'Validé',
        ferme: 'Inscriptions fermées',
        termine: 'Terminé',
    };
    return (
        <span className={`px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest ${styles[status] || styles.ferme}`}>
            {labels[status] || status}
        </span>
    );
};

const TournamentInfo = ({ tournament }) => {

    const {roles, email} = useAuthContext();
    const isPresident = roles?.includes('ROLE_PRESIDENT') || roles?.includes('ROLE_ADMIN');
    const isAdmin = roles?.includes('ROLE_ADMIN');
    console.log(roles, email)

    const fmt = (dateStr) =>
        new Date(dateStr).toLocaleDateString('fr-FR', {
            day: 'numeric', month: 'long', year: 'numeric'
        });

    const registrationsCount = tournament.tournamentRegistrations?.length ?? 0;
    const placesLeft = Math.max(0, 16 - registrationsCount);
    const fillPercent = Math.min(100, (registrationsCount / 16) * 100);

    return (
        <div className="space-y-4">
            {/* Header card */}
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

            {/* Jauge places */}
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
                            background: fillPercent >= 100
                                ? '#ef4444'
                                : fillPercent >= 70
                                    ? '#f97316'
                                    : '#10b981'
                        }}
                    />
                </div>
                <p className="text-zinc-500 text-xs mt-2">
                    {placesLeft > 0 ? `${placesLeft} place${placesLeft > 1 ? 's' : ''} restante${placesLeft > 1 ? 's' : ''}` : 'Complet'}
                </p>
            </div>

            {/* Infos */}
            <div className="bg-zinc-900 rounded-2xl px-5 border border-zinc-800">
                <InfoRow icon="📅" label="Date de début" value={fmt(tournament.startDate)} />
                <InfoRow icon="🏁" label="Date de fin" value={fmt(tournament.endDate)} />
                <InfoRow icon="⏰" label="Clôture inscriptions" value={fmt(tournament.registrationDeadline)} />
                <InfoRow icon="📍" label="Adresse" value={`${tournament.address}, ${tournament.city} ${tournament.postalClub}`} />
                <InfoRow icon="✉️" label="Contact" value={tournament.contactEmail} />
            </div>
            { isPresident && (tournament.status === "ouvert" || tournament.status === "valide") ? (
                <div className=" px-5 ">
                            <button className="main-button" type="submit">
                                Inscrire une équipe
                            </button>
                </div>
            ) : ( <div></div>)}
            { isAdmin && tournament.status === "en_attente" ? (
                <>
                    <div className=" px-5 ">
                        <button className="main-button" type="submit">
                            Validé le tournois
                        </button>
                    </div>
                    <div className=" px-5 ">
                        <button className="main-button" type="submit">
                            Refuser le tournois
                        </button>
                    </div>
                </>
            ) : ( <div></div>)}
        </div>
    );
};

export default TournamentInfo;