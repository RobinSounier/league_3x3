import React from 'react';
import { CiImageOn } from "react-icons/ci";
import { HiLocationMarker } from "react-icons/hi";
import {Link} from "react-router-dom";
import {API_ROOT} from "../../constants/apiConstants.js";

const statusConfig = {
    open: { label: "Ouvert", color: "bg-emerald-500/20 text-emerald-400 border border-emerald-500/40" },
    closed: { label: "Fermé", color: "bg-red-500/20 text-red-400 border border-red-500/40" },
    upcoming: { label: "À venir", color: "bg-amber-500/20 text-amber-400 border border-amber-500/40" },
};

const TournamentCard = ({ data }) => {
    const status = statusConfig[data.status?.toLowerCase()] ?? {
        label: data.status,
        color: "bg-emerald-500/20 text-emerald-400 border border-emerald-500/40",
    };
    return (
        <Link to={`/competitions/${data.id}`} >
            <div
                className="group relative border border-white/10 bg-[#1a1a1a] hover:bg-[#222] hover:border-white/20 transition-all duration-300 cursor-pointer overflow-hidden rounded-sm mx-4 my-3">

                {/* Subtle top accent line */}
                <div
                    className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-white/20 to-transparent"/>

                <div className="flex items-stretch gap-0">

                    {/* Image / Placeholder */}
                    <div
                        className="relative w-36 min-h-full shrink-0 bg-[#141414] flex items-center justify-center border-r border-white/10 group-hover:border-white/20 transition-colors duration-300">
                        {data.posterUrl ? (
                            <img
                                src={`${API_ROOT}${data.posterUrl}`}
                                alt={data.name}
                                className="w-full h-full object-cover"
                            />
                        ) : (
                            <div
                                className="flex flex-col items-center gap-2 opacity-25 group-hover:opacity-35 transition-opacity">
                                <CiImageOn color="#ffffff" size="48px"/>
                                <span className="text-white/40 text-[10px] uppercase tracking-widest">No image</span>
                            </div>
                        )}
                    </div>

                    {/* Content */}
                    <div className="flex flex-col justify-between gap-3 p-5 flex-1 min-w-0">

                        {/* Top row */}
                        <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0">
                                <h2 className="text-white font-semibold text-base tracking-wide truncate leading-tight">
                                    {data.name}
                                </h2>
                                {data.description && (
                                    <p className="text-white/45 text-sm mt-1 line-clamp-2 leading-relaxed">
                                        {data.description}
                                    </p>
                                )}
                            </div>

                            {/* Status badge */}
                            <span
                                className={`flex-shrink-0 text-[11px] font-semibold uppercase tracking-widest px-3 py-1 rounded-full ${status.color}`}>
                            {status.label}
                        </span>
                        </div>

                        {/* Bottom row */}
                        <div className="flex items-center gap-4 pt-2 border-t border-white/5">
                            {(data.city || data.postalClub) && (
                                <div className="flex items-center gap-1.5 text-white/40 text-xs">
                                    <HiLocationMarker size="13px" className="flex-shrink-0"/>
                                    <span className="truncate">
                                    {[data.city, data.postalClub].filter(Boolean).join(", ")}
                                </span>
                                </div>
                            )}
                            <div className="flex items-center gap-1.5 text-white/20 text-xs ml-auto">
                                <span className="uppercase tracking-widest">Tournoi</span>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </Link>
    );
};

export default TournamentCard;