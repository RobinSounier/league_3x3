import React, { useState } from 'react';
import axios from 'axios';
import { useAuthContext } from "../../../contexts/AuthContext.jsx";
import { API_URL } from "../../../constants/apiConstants.js";
import ErrorMessage from "../../UI/ErrorMessage.jsx";
import CustomInput from "../../UI/CustomInput.jsx";
import ButtonLoader from "../../loader/ButtonLoader.jsx";

const ClubContactForm = ({ club }) => {
    const { token } = useAuthContext();
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);

    const [form, setForm] = useState({
        contactEmail: club.contactEmail ?? "",
        contactPhone: club.contactPhone ?? "",
        website: club.website ?? "",
        logoUrl: club.logoUrl ?? "",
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
            setError("Erreur lors de la mise à jour des coordonnées.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="bg-white/5 border border-white/10 rounded-2xl p-6">
            <div className={'flex justify-between items-center'}>
                <h2 className="text-base font-medium text-white ">Contact & liens</h2>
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
                <CustomInput label="Email de contact" type="email" state={form.contactEmail} callable={handleChange('contactEmail')} />
                <CustomInput label="Téléphone" type="tel" state={form.contactPhone} callable={handleChange('contactPhone')} />
                <CustomInput label="Site web" type="url" state={form.website} callable={handleChange('website')} placeholder="https://..." />
                <CustomInput label="URL du logo" type="url" state={form.logoUrl} callable={handleChange('logoUrl')} placeholder="https://..." />
            </div>

            {error && <ErrorMessage message={error} />}

            {success && (
                <p className="text-sm text-green-400 mt-3">Coordonnées mises à jour.</p>
            )}


        </form>
    );
};

export default ClubContactForm;