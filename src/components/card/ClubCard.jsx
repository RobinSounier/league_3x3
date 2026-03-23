import React from 'react';
import { CiImageOn } from "react-icons/ci";
import { HiLocationMarker } from "react-icons/hi";
import { HiOutlineUserGroup, HiOutlineTrophy } from "react-icons/hi2";
import { Link } from "react-router-dom";

const ClubCard = ({ data }) => {
    return (
        <Link to={`/club/${data.slug}`}>
            <div className="group relative border border-white/10 bg-[#1a1a1a] hover:bg-[#222] hover:border-white/20 transition-all duration-300 cursor-pointer overflow-hidden rounded-sm mx-4 my-3">

                {/* Accent line */}
                <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent"/>

                <div className="flex items-stretch gap-0">

                    {/* Image / Placeholder */}
                    <div className="relative w-36 min-h-full flex-shrink-0 bg-[#141414] flex items-center justify-center border-r border-white/10 group-hover:border-white/20 transition-colors duration-300">
                        {data.logoUrl ? (
                            <img
                                src={data.logoUrl}
                                alt={data.name}
                                className="w-full h-full object-cover"
                            />
                        ) : (
                            <div className="flex flex-col items-center gap-2 opacity-25 group-hover:opacity-35 transition-opacity">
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
                                <div className="flex items-center gap-2">
                                    <h2 className="text-white font-semibold text-base tracking-wide truncate leading-tight">
                                        {data.name}
                                    </h2>
                                    {data.shortName && (
                                        <span className="text-white/30 text-xs uppercase tracking-widest flex-shrink-0">
                                            {data.shortName}
                                        </span>
                                    )}
                                </div>
                                {data.description && (
                                    <p className="text-white/45 text-sm mt-1 line-clamp-2 leading-relaxed">
                                        {data.description}
                                    </p>
                                )}
                            </div>

                            {/* Badge équipes */}
                            {data.teams?.length > 0 && (
                                <span className="flex-shrink-0 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest px-3 py-1 rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/40">
                                    <HiOutlineUserGroup size="12px"/>
                                    {data.teams.length} équipe{data.teams.length > 1 ? 's' : ''}
                                </span>
                            )}
                        </div>

                        {/* Bottom row */}
                        <div className="flex items-center gap-4 pt-2 border-t border-white/5">
                            {(data.city || data.postalCode) && (
                                <div className="flex items-center gap-1.5 text-white/40 text-xs">
                                    <HiLocationMarker size="13px" className="flex-shrink-0"/>
                                    <span className="truncate">
                                        {[data.city, data.postalCode].filter(Boolean).join(", ")}
                                    </span>
                                </div>
                            )}
                            {data.tournaments?.length > 0 && (
                                <div className="flex items-center gap-1.5 text-white/40 text-xs">
                                    <HiOutlineTrophy size="13px" className="flex-shrink-0"/>
                                    <span>{data.tournaments.length} tournoi{data.tournaments.length > 1 ? 's' : ''}</span>
                                </div>
                            )}
                            <div className="flex items-center gap-1.5 text-white/20 text-xs ml-auto">
                                <span className="uppercase tracking-widest">Club</span>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </Link>
    );
};

export default ClubCard;