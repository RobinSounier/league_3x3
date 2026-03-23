import React from 'react';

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

export default RegistrationCard;