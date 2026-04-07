import React, {useEffect, useState} from 'react';
import {API_ROOT} from "../../../../constants/apiConstants.js";
import axios from "axios";
import {useAuthContext} from "../../../../contexts/AuthContext.jsx";
import ErrorMessage from "../../../UI/ErrorMessage.jsx";
import CustomInput from "../../../UI/CustomInput.jsx";

const CreateTeamModal = ({ clubId, onClose, onCreated }) => {
    const { token } = useAuthContext();
    const [name, setName] = useState('');
    const [color, setColor] = useState('#000000');
    const [categoryId, setCategoryId] = useState('');
    const [categories, setCategories] = useState([]);
    const [errorMessage, setErrorMessage] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const { data } = await axios.get(`${API_ROOT}/api/categories`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setCategories(data['hydra:member'] || data.member || []);
            } catch (err) {
                console.error('Erreur chargement catégories:', err);
            }
        };
        fetchCategories();
    }, [token]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrorMessage('');
        setIsLoading(true);

        try {
            if (!name || !categoryId) {
                setErrorMessage('Veuillez remplir tous les champs obligatoires');
                return;
            }

            await axios.post(`${API_ROOT}/api/teams`, {
                name,
                club: `/api/clubs/${clubId}`,
                category: `/api/categories/${categoryId}`,
                color: color || null,
                isActive: true,
            }, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'application/ld+json',
                }
            });

            onCreated();
            onClose();
        } catch (err) {
            setErrorMessage(err.response?.data?.message || err.response?.data?.['hydra:description'] || 'Erreur lors de la création');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm" onClick={onClose}>
            <div className="w-full max-w-md bg-[#0a0a0a] border border-white/10 rounded-2xl p-8 shadow-2xl" onClick={(e) => e.stopPropagation()}>
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-lg font-semibold text-white">Créer une équipe</h2>
                    <button onClick={onClose} className="text-white/40 hover:text-white text-xl transition-colors">&times;</button>
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <CustomInput
                        label="Nom de l'équipe"
                        type="text"
                        placeholder="Ex: Les Tigres"
                        state={name}
                        callable={(e) => setName(e.target.value)}
                    />

                    <div className="flex flex-col gap-1">
                        <label className="text-sm text-white/60">Catégorie</label>
                        <select
                            value={categoryId}
                            onChange={(e) => setCategoryId(e.target.value)}
                            className="bg-white/5 border border-white/10 text-white text-sm rounded-lg px-4 py-2.5 focus:outline-none focus:border-white/30 transition-colors"
                        >
                            <option value="" className="bg-[#0a0a0a]">Sélectionner une catégorie</option>
                            {categories.map((cat) => (
                                <option key={cat.id} value={cat.id} className="bg-[#0a0a0a]">
                                    {cat.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="flex flex-col gap-1">
                        <label className="text-sm text-white/60">Couleur</label>
                        <div className="flex items-center gap-3">
                            <input
                                type="color"
                                value={color}
                                onChange={(e) => setColor(e.target.value)}
                                className="w-10 h-10 rounded-lg border border-white/10 cursor-pointer bg-transparent"
                            />
                            <span className="text-sm text-white/40">{color}</span>
                        </div>
                    </div>

                    {errorMessage && <ErrorMessage message={errorMessage} />}

                    <div className="flex gap-3 mt-2">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 text-sm border border-white/10 text-white/60 hover:text-white hover:border-white/30 py-2.5 rounded-lg transition-all"
                        >
                            Annuler
                        </button>
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="flex-1 text-sm bg-green-500/20 text-green-400 hover:bg-green-500/30 border border-green-500/30 py-2.5 rounded-lg transition-all disabled:opacity-50"
                        >
                            {isLoading ? 'Création...' : 'Créer l\'équipe'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CreateTeamModal;