import React from 'react';
import InfoRow from '../tournament/utils/InfoRow.jsx';
import { CiImageOn } from 'react-icons/ci';

const ClubInfo = ({ club }) => {
    return (
        <div className="space-y-4">

            {/* Header card */}
            <div className="bg-zinc-900 rounded-2xl p-6 border border-zinc-800">
                <div className="flex items-start gap-4 mb-4">

                    {/* Logo */}
                    <div className="w-16 h-16 flex-shrink-0 bg-zinc-800 rounded-xl flex items-center justify-center border border-zinc-700 overflow-hidden">
                        {club.logoUrl ? (
                            <img src={club.logoUrl} alt={club.name} className="w-full h-full object-cover" />
                        ) : (
                            <CiImageOn color="#ffffff" size="28px" className="opacity-20" />
                        )}
                    </div>

                    <div className="min-w-0">
                        <p className="text-orange-400 text-xs font-bold uppercase tracking-widest mb-1">Club</p>
                        <h1 className="text-zinc-100 text-2xl font-black leading-tight">{club.name}</h1>
                        {club.shortName && (
                            <span className="text-zinc-500 text-xs uppercase tracking-widest">{club.shortName}</span>
                        )}
                    </div>
                </div>

                {club.description && (
                    <p className="text-zinc-400 text-sm leading-relaxed">{club.description}</p>
                )}
            </div>

            {/* Infos */}
            <div className="bg-zinc-900 rounded-2xl px-5 border border-zinc-800">
                {(club.city || club.postalCode) && (
                    <InfoRow icon="📍" label="Ville" value={[club.city, club.postalCode].filter(Boolean).join(', ')} />
                )}
                {club.address && (
                    <InfoRow icon="🏠" label="Adresse" value={club.address} />
                )}
                {club.contactEmail && (
                    <InfoRow icon="✉️" label="Email" value={club.contactEmail} />
                )}
                {club.contactPhone && (
                    <InfoRow icon="📞" label="Téléphone" value={club.contactPhone} />
                )}
                {club.website && (
                    <InfoRow icon="🌐" label="Site web" value={club.website} />
                )}
            </div>

            {/* Stats */}
            <div className="bg-zinc-900 rounded-2xl px-5 border border-zinc-800">
                <InfoRow icon="👥" label="Équipes" value={club.teams?.length ?? 0} />
                <InfoRow icon="🏆" label="Tournois organisés" value={club.tournaments?.length ?? 0} />
            </div>
        </div>
    );
};

export default ClubInfo;