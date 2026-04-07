import React, {useEffect, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {fetchCategories} from '../../../../store/category/categorySlice.jsx';
import {API_ROOT, API_URL} from "../../../../constants/apiConstants.js";
import axios from "axios";
import ButtonLoader from "../../../loader/ButtonLoader.jsx";

const TeamModal = ({team, onClose, onDeleted}) => {
    const dispatch = useDispatch();
    const {categories} = useSelector((state) => state.category);
    const [playersData, setPlayersData] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    const playerCount = team.players?.length ?? 0;
    const isFull = playerCount >= 3;

    const handleClickDelete = async () => {
        try {
            await axios.delete(`${API_URL}/teams/${team.id}`, {
                headers: {Authorization: `Bearer ${localStorage.getItem('token')}`}
            });
            onDeleted();
            onClose();
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        if (categories.length === 0) dispatch(fetchCategories());
    }, [categories.length, dispatch]);

    useEffect(() => {
        if (!team.players || playerCount === 0) {
            setIsLoading(false);
            return;
        }

        const fetchPlayers = async () => {
            setIsLoading(true);
            const token = localStorage.getItem('token');
            const results = await Promise.all(
                team.players.map(async (player) => {
                    if (typeof player !== 'string') return player;
                    const {data} = await axios.get(`${API_ROOT}${player}`, {
                        headers: {Authorization: `Bearer ${token}`}
                    });
                    return data;
                })
            );
            setPlayersData(results);
            setIsLoading(false);
        };

        fetchPlayers();
    }, [playerCount, team.players]);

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
                {isLoading ? (
                    <div className="flex justify-center py-10">
                        <ButtonLoader />
                    </div>
                ) : (
                    <>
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
                            <button onClick={onClose} className="text-white/40 hover:text-white text-xl leading-none">
                                ✕
                            </button>
                        </div>

                        {team.color && (
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-6 h-6 rounded-full border border-white/10" style={{ backgroundColor: team.color }} />
                                <span className="text-sm text-white/60">Couleur de l'équipe</span>
                            </div>
                        )}

                        <div className="mb-4">
                            <p className="text-xs text-white/40 uppercase tracking-widest mb-3">Joueurs</p>
                            {playersData.length === 0 ? (
                                <p className="text-sm text-white/30 italic">Aucun joueur pour l'instant</p>
                            ) : (
                                <div className="flex flex-col gap-2">
                                    {playersData.map((player, index) => {
                                        const initials = `${player.firstName?.[0] ?? ''}${player.lastName?.[0] ?? ''}`;
                                        const name = `${player.firstName ?? ''} ${player.lastName ?? ''}`.trim();
                                        const isCaptain = team.captain?.id === player.id;

                                        return (
                                            <div key={index} className="flex items-center gap-3 bg-white/5 rounded-lg px-3 py-2">
                                                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-xs font-medium text-white">
                                                    {initials || '?'}
                                                </div>
                                                <span className="text-sm text-white flex-1">{name || 'Inconnu'}</span>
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

                        {team.category && (
                            <div className="border-t border-white/10 pt-4 pb-4">
                                <p className="text-xs text-white/40 uppercase tracking-widest mb-1">Catégorie</p>
                                <p className="text-sm text-white">{categoryName}</p>
                            </div>
                        )}

                        <div className="border-t border-white/10 pt-4">
                            <p className="text-xs text-white/40 uppercase tracking-widest mb-1">Suppression</p>
                            <button
                                onClick={() => {
                                    if (confirm("Voulez-vous vraiment supprimer cette équipe ?")) {
                                        handleClickDelete();
                                    }
                                }}
                                className="text-xs border border-white/10 text-white/60 hover:text-white hover:border-white/30 hover:bg-red-400/30 px-3 py-1.5 rounded-lg transition-all"
                            >
                                Supprimer l'équipe
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default TeamModal;


