import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthContext } from "../../contexts/AuthContext.jsx";
import { useSelector, useDispatch } from 'react-redux';
import { fetchCategories } from "../../store/category/categorySlice.jsx";
import { API_ROOT } from "../../constants/apiConstants.js";
import axios from "axios";
import CustomInput from "../UI/CustomInput.jsx";
import ErrorMessage from "../UI/ErrorMessage.jsx";
import ButtonLoader from "../loader/ButtonLoader.jsx";

const NewTournamentForm = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { token, clubId } = useAuthContext();
    const { categories } = useSelector((state) => state.category);


    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [address, setAddress] = useState('');
    const [city, setCity] = useState('');
    const [postalCode, setPostalCode] = useState('');
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [registrationDeadline, setRegistrationDeadline] = useState('');
    const [maxTeams, setMaxTeams] = useState('');
    const [contactEmail, setContactEmail] = useState('');
    const [selectedCategories, setSelectedCategories] = useState([]);
    const [errorMessage, setErrorMessage] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [longitude, setLongitude] = useState('');
    const [latitude, setLatitude] = useState('');

    // Clubs du user pour le select organizerClub
    const [clubs, setClubs] = useState([]);
    const [selectedClubId, setSelectedClubId] = useState('');

    useEffect(() => {
        if (categories.length === 0) dispatch(fetchCategories());
    }, [categories.length, dispatch]);

    useEffect(() => {
        const fetchClubs = async () => {
            try {
                const { data } = await axios.get(`${API_ROOT}/api/clubs`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                const clubList = data['hydra:member'] || data.member || [];
                setClubs(clubList);
                if (clubList.length === 1) setSelectedClubId(clubList[0].id);
            } catch (err) {
                console.error('Erreur chargement clubs:', err);
            }
        };
        fetchClubs();
    }, [token]);

    const toggleCategory = (catId) => {
        setSelectedCategories((prev) =>
            prev.includes(catId)
                ? prev.filter((id) => id !== catId)
                : [...prev, catId]
        );
    };

    const slugify = (text) =>
        text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
            .replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrorMessage('');
        setIsLoading(true);

        try {
            if (!name || !address || !city || !postalCode || !startDate || !endDate || !registrationDeadline || !maxTeams ) {
                setErrorMessage('Veuillez remplir tous les champs obligatoires');
                return;
            }

            if (selectedCategories.length === 0) {
                setErrorMessage('Veuillez sélectionner au moins une catégorie');
                return;
            }

            if (new Date(endDate) < new Date(startDate)) {
                setErrorMessage('La date de fin doit être après la date de début');
                return;
            }

            if (new Date(registrationDeadline) > new Date(startDate)) {
                setErrorMessage('La date limite d\'inscription doit être avant le début du tournoi');
                return;
            }

            await axios.post(`${API_ROOT}/api/tournaments`, {
                name,
                slug: slugify(name),
                description: description || null,
                organizerClub: `/api/clubs/${clubId}`,
                address,
                city,
                postalClub: postalCode,
                latitude: parseFloat(latitude),
                longitude: parseFloat(longitude),
                startDate,
                endDate,
                registrationDeadline,
                maxTeamsPerCategory: parseInt(maxTeams),
                status: 'en_attente',
                contactEmail: contactEmail || null,
                category: selectedCategories.map((id) => `/api/categories/${id}`),
            }, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'application/ld+json',
                }
            });

            navigate('/tournaments');
        } catch (err) {
            setErrorMessage(
                err.response?.data?.['hydra:description'] ||
                err.response?.data?.detail ||
                err.response?.data?.message ||
                'Erreur lors de la création'
            );
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="max-w-2xl mx-auto px-4 py-8">
            {/* Infos générales */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-6">
                <h2 className="text-base font-medium text-white mb-4">Informations générales</h2>
                <div className="flex flex-col gap-3">
                    <CustomInput label="Nom du tournoi *" type="text" placeholder="Ex: Open 3x3 Toulouse"
                                 state={name} callable={(e) => setName(e.target.value)} />

                    <div className="flex flex-col gap-1">
                        <label className="text-sm text-white/60">Description</label>
                        <textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Décrivez votre tournoi..."
                            rows={3}
                            className="bg-white/5 border border-white/10 text-white text-sm rounded-lg px-4 py-2.5 focus:outline-none focus:border-white/30 transition-colors resize-none"
                        />
                    </div>

                    <CustomInput label="Email de contact" type="email" placeholder="contact@exemple.com"
                                 state={contactEmail} callable={(e) => setContactEmail(e.target.value)} />

                </div>
            </div>

            {/* Lieu */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-6">
                <h2 className="text-base font-medium text-white mb-4">Lieu</h2>
                <div className="flex flex-col gap-3">
                    <CustomInput label="Adresse *" type="text" placeholder="123 Rue du Sport"
                                 state={address} callable={(e) => setAddress(e.target.value)} />
                    <div className="grid grid-cols-2 gap-3">
                        <CustomInput label="Ville *" type="text" placeholder="Toulouse"
                                     state={city} callable={(e) => setCity(e.target.value)} />
                        <CustomInput label="Code postal *" type="text" placeholder="31000"
                                     state={postalCode} callable={(e) => setPostalCode(e.target.value)} />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                        <CustomInput label="Latitude *" type="number" placeholder="43.60446"
                                     state={latitude} callable={(e) => setLatitude(e.target.value)} />
                        <CustomInput label="Longitude *" type="number" placeholder="1.44425"
                                     state={longitude} callable={(e) => setLongitude(e.target.value)} />
                    </div>
                </div>
            </div>

            {/* Dates */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-6">
                <h2 className="text-base font-medium text-white mb-4">Dates</h2>
                <div className="flex flex-col gap-3">
                    <div className="grid grid-cols-2 gap-3">
                        <CustomInput label="Date de début *" type="date" placeholder=""
                                     state={startDate} callable={(e) => setStartDate(e.target.value)} />
                        <CustomInput label="Date de fin *" type="date" placeholder=""
                                     state={endDate} callable={(e) => setEndDate(e.target.value)} />
                    </div>
                    <CustomInput label="Date limite d'inscription *" type="date" placeholder=""
                                 state={registrationDeadline} callable={(e) => setRegistrationDeadline(e.target.value)} />
                </div>
            </div>

            {/* Catégories & Config */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-6">
                <h2 className="text-base font-medium text-white mb-4">Catégories & Configuration</h2>
                <div className="flex flex-col gap-4">
                    <div>
                        <label className="text-sm text-white/60 mb-2 block">Catégories *</label>
                        <div className="flex flex-wrap gap-2">
                            {categories.map((cat) => {
                                const isSelected = selectedCategories.includes(cat.id);
                                return (
                                    <button
                                        key={cat.id}
                                        type="button"
                                        onClick={() => toggleCategory(cat.id)}
                                        className={`text-xs px-3 py-1.5 rounded-lg border transition-all ${
                                            isSelected
                                                ? 'bg-green-500/20 text-green-400 border-green-500/30'
                                                : 'bg-white/5 text-white/40 border-white/10 hover:border-white/30'
                                        }`}
                                    >
                                        {cat.name}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    <CustomInput label="Nombre max d'équipes par catégorie *" type="number" placeholder="8"
                                 state={maxTeams} callable={(e) => setMaxTeams(e.target.value)} />
                </div>
            </div>

            {errorMessage && <ErrorMessage message={errorMessage} />}

            <div className="flex gap-3 mt-2">
                <button
                    type="button"
                    onClick={() => navigate(-1)}
                    className="flex-1 text-sm border border-white/10 text-white/60 hover:text-white hover:border-white/30 py-3 rounded-xl transition-all"
                >
                    Annuler
                </button>
                {isLoading ? (
                    <div className="flex-1 flex justify-center py-3">
                        <ButtonLoader />
                    </div>
                ) : (
                    <button
                        type="submit"
                        className="flex-1 text-sm bg-green-500/20 text-green-400 hover:bg-green-500/30 border border-green-500/30 py-3 rounded-xl transition-all font-medium"
                    >
                        Créer le tournoi
                    </button>
                )}
            </div>
        </form>
    );
};

export default NewTournamentForm;