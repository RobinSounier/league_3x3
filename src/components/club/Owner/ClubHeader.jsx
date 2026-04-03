import React from 'react';

const ClubHeader = ({ club }) => {
    return (
        <div className="flex items-center gap-4 mb-6">
            {club.logoUrl ? (
                <img
                    src={club.logoUrl}
                    alt={club.name}
                    className="w-16 h-16 rounded-xl object-cover border border-white/10"
                />
            ) : (
                <div className="w-16 h-16 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center text-xl font-medium text-white">
                    {club.shortName ?? club.name.slice(0, 3).toUpperCase()}
                </div>
            )}

            <div>
                <h1 className="text-2xl font-medium text-white">{club.name}</h1>
                <p className="text-sm text-white/40 mt-1">
                    {club.city} · {club.postalCode} · Espace administrateur
                </p>
            </div>
        </div>
    );
};

export default ClubHeader;