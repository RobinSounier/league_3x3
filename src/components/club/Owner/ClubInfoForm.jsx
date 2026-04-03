import React, { useState } from 'react';
import axios from 'axios';
import { useAuthContext } from "../../../contexts/AuthContext.jsx";
import { API_URL } from "../../../constants/apiConstants.js";
import ErrorMessage from "../../UI/ErrorMessage.jsx";
import CustomInput from "../../UI/CustomInput.jsx";
import ButtonLoader from "../../loader/ButtonLoader.jsx";

const ClubInfoForm = ({ club }) => {
    const { token } = useAuthContext();
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);

    const [form, setForm] = useState({
        name: club.name ?? "",
        shortName: club.shortName ?? "",
        description: club.description ?? "",
        city: club.city ?? "",
        postalCode: club.postalCode ?? "",
        address: club.address ?? "",
    });

    const handleChange = (field) => (e) => {
        setForm((prev) => ({ ...prev, [field]: e.target.value }));
        setSuccess(false);
        setError("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError("");
        setSuccess(false);

        try {
            await axios.patch(`${API_URL}/clubs/${club.id}`, form, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'application/merge-patch+json',
                },
            });
            setSuccess(true);
        } catch (err) {
            setError("Erreur lors de la mise à jour du club.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="bg-white/5 border border-white/10 rounded-2xl p-6">
            <div className={'flex justify-between items-center'}>
                <h2 className="text-base font-medium text-white ">Informations générales</h2>
                <div className="">
                    {isLoading ? (
                        <div className="flex justify-center"><ButtonLoader /></div>
                    ) : (
                        <button type="submit" className="bg-blue-800 px-2 py-1 rounded-lg">
                            Sauvegarder
                        </button>
                    )}
                </div>
            </div>
            <div className="space-y-1">
                <CustomInput label="Nom du club" type="text" state={form.name} callable={handleChange('name')} />
                <CustomInput label="Nom court" type="text" state={form.shortName} callable={handleChange('shortName')} />

                <div className="flex flex-col gap-1">
                    <label className="text-xs text-white/40">Description</label>
                    <textarea
                        value={form.description}
                        onChange={handleChange('description')}
                        rows={3}
                        className="bg-[#2a2a2a] border border-white/15 rounded-lg px-3 py-2 text-sm text-white resize-none focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-700 transition duration-200"
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <CustomInput label="Ville" type="text" state={form.city} callable={handleChange('city')} />
                    <CustomInput label="Code postal" type="text" state={form.postalCode} callable={handleChange('postalCode')} />
                </div>

                <CustomInput label="Adresse" type="text" state={form.address} callable={handleChange('address')} />
            </div>

            {error && <ErrorMessage message={error} />}

            {success && (
                <p className="text-sm text-green-400 mt-3">Modifications sauvegardées.</p>
            )}

        </form>
    );
};

export default ClubInfoForm;