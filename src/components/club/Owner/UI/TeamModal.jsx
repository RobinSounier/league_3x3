import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCategories } from '../../../../store/category/categorySlice.jsx';

const TeamModal = ({ team, onClose }) => {
    const dispatch = useDispatch();
    const { categories } = useSelector((state) => state.category);

    const playerCount = team.players?.length ?? 0;
    const isFull = playerCount >= 3;

    useEffect(() => {
        if (categories.length === 0) {
            dispatch(fetchCategories());
        }
    }, []);

    const categoryName = categories.find(
        (c) => `/api/categories/${c.id}` === team.category
    )?.name ?? team.category;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60"
            onClick={onClose}
        >
            <div
                className="bg-[#18191a] border border-white/10 rounded-2xl p-6 w-full max-w-md"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h2 className="text-lg font-medium text-white">{team.name}</h2>
                        <p className="text-xs text-white/40 mt-1">
                            {playerCount}/3 joueurs ·{' '}
                            <span className={isFull ? 'text-green-400' : 'text-amber-400'}>
                                {isFull ? 'Complète' : 'Incomplète'}
                            </span>
                        </p>
                    </div>
                    <button
                        onClick={onClose}
                        className="text-white/40 hover:text-white text-xl leading-none"
                    >
                        ✕
                    </button>
                </div>

                {/* Couleur */}
                {team.color && (
                    <div className="flex items-center gap-3 mb-4">
                        <div
                            className="w-6 h-6 rounded-full border border-white/10"
                            style={{ backgroundColor: team.color }}
                        />
                        <span className="text-sm text-white/60">Couleur de l'équipe</span>
                    </div>
                )}

                {/* Joueurs */}
                <div className="mb-4">
                    <p className="text-xs text-white/40 uppercase tracking-widest mb-3">Joueurs</p>
                    {playerCount === 0 ? (
                        <p className="text-sm text-white/30 italic">Aucun joueur pour l'instant</p>
                    ) : (
                        <div className="flex flex-col gap-2">
                            {team.players.map((player, index) => {
                                const isIri = typeof player === 'string';
                                const initials = isIri
                                    ? '?'
                                    : `${player.firstName?.[0] ?? ''}${player.lastName?.[0] ?? ''}`;
                                const name = isIri
                                    ? player
                                    : `${player.firstName} ${player.lastName}`;
                                const isCaptain = !isIri && team.captain?.id === player.id;

                                return (
                                    <div
                                        key={index}
                                        className="flex items-center gap-3 bg-white/5 rounded-lg px-3 py-2"
                                    >
                                        <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-xs font-medium text-white">
                                            {initials}
                                        </div>
                                        <span className="text-sm text-white flex-1">{name}</span>
                                        {isCaptain && (
                                            <span className="text-xs bg-purple-500/20 text-purple-300 px-2 py-0.5 rounded-full">
                                                Capitaine
                                            </span>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>

                {/* Catégorie */}
                {team.category && (
                    <div className="border-t border-white/10 pt-4">
                        <p className="text-xs text-white/40 uppercase tracking-widest mb-1">Catégorie</p>
                        <p className="text-sm text-white">{categoryName}</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default TeamModal;