import React from 'react';
import { useNavigate } from 'react-router-dom'; // Import pour la navigation
import { AVATAR_URL } from '../../constants/apiConstants.js';

const PlayerCard = ({ data }) => {
    const navigate = useNavigate(); // Initialisation du hook

    const initials = `${data.firstName?.[0] ?? ''}${data.lastName?.[0] ?? ''}`.toUpperCase();

    // On récupère le nom de l'équipe soit dans data, soit dans le store si nécessaire
    // Note : Il est préférable de passer le nom de l'équipe directement dans "data"
    // pour éviter de multiplier les appels API dans le useEffect d'une carte.
    const teamName = data.teams?.[0]?.name || data.member?.[0]?.name || "Sans équipe";

    const handleCardClick = () => {
        // Redirection vers la page stats (adapte le chemin selon tes routes)
        // On peut aussi passer l'ID dans l'URL si besoin : `/stats/${data.id}`
        navigate(`/playerStat/${data.id}`);
    };

    return (
        <div
            onClick={handleCardClick}
            className="ml-6 relative w-auto rounded-2xl overflow-hidden bg-[#18191a] border border-white/10 shadow-lg hover:-translate-y-1 hover:border-blue-500/50 transition-all duration-200 cursor-pointer group"
        >
            {/* Barre accent top */}
            <div className="h-0.5 w-full bg-[#695cfe] group-hover:bg-blue-400 transition-colors" />

            {/* Avatar + Nom */}
            <div className="flex items-center px-4 pt-5 pb-3 gap-3">
                {/* Avatar */}
                <div className="w-16 h-16 rounded-full border-2 border-white/10 overflow-hidden bg-[#695cfe] flex items-center justify-center shadow-md shadow-blue-500/30 shrink-0">
                    {data.avatarUrl ? (
                        <img
                            src={`${AVATAR_URL}/${data.avatarUrl}`}
                            alt={`${data.firstName} ${data.lastName}`}
                            className="w-full h-full object-cover"
                        />
                    ) : (
                        <span className="text-white font-bold text-xl">
                            {initials}
                        </span>
                    )}
                </div>

                {/* Nom */}
                <div className="flex flex-col">
                    <p className="text-white font-bold text-sm uppercase leading-tight tracking-wide">
                        {data.firstName}{' '}
                        <span className="text-blue-400">{data.lastName}</span>
                    </p>
                    {data.position && (
                        <p className="text-white/40 text-[10px] uppercase tracking-widest mt-0.5">
                            {data.position}
                        </p>
                    )}
                </div>
            </div>

            {/* Séparateur */}
            <div className="mx-4 h-px bg-white/5" />

            {/* Équipe */}
            <div className="flex items-center gap-2 px-4 py-3">
                <div className="w-7 h-7 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center shrink-0">
                    <svg className="w-3.5 h-3.5 text-blue-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
                        <circle cx="9" cy="7" r="4" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M23 20v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
                    </svg>
                </div>
                <div className="overflow-hidden">
                    <p className="text-white/30 text-[9px] uppercase tracking-widest">Équipe</p>
                    <p className="text-white/70 text-xs font-medium truncate">
                        {teamName}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default PlayerCard;