import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchClubById } from "../../store/Club/ClubSlice.jsx";
import PageLoader from "../../components/loader/PageLoader.jsx";
import ClubHeader from "../../components/club/Owner/ClubHeader.jsx";
import ClubInfoForm from "../../components/club/Owner/ClubInfoForm.jsx";
import ClubContactForm from "../../components/club/Owner/ClubContactForm.jsx";
import ClubTeamsAdmin from "../../components/club/Owner/ClubTeamsAdmin.jsx";
import ClubStatsBar from "../../components/club/Owner/ ClubStatsBar.jsx"

const TABS = [
    { key: 'infos', label: 'Infos du club' },
    { key: 'teams', label: 'Équipes' },
    { key: 'invitations', label: 'Invitations' },
];

const MyClub = () => {
    const { id } = useParams();
    const dispatch = useDispatch();
    const { loading, currentClub } = useSelector((state) => state.club);
    const [activeTab, setActiveTab] = useState('infos');

    useEffect(() => {
        void dispatch(fetchClubById(id));
    }, [dispatch, id]);

    if (loading) return <PageLoader />;
    if (!currentClub) return null;

    return (
        <div className="p-6 text-white">
            <ClubHeader club={currentClub} />
            <ClubStatsBar club={currentClub} />

            {/* Tab bar */}
            <div className="flex gap-1 border-b border-white/10 mb-6">
                {TABS.map((tab) => (
                    <button
                        key={tab.key}
                        onClick={() => setActiveTab(tab.key)}
                        className={`px-4 py-2 text-sm font-medium transition-all border-b-2 -mb-px
                            ${activeTab === tab.key
                            ? 'border-blue text-white'
                            : 'border-transparent text-white/40 hover:text-white/70'
                        }`}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Contenu */}
            {activeTab === 'infos' && (
                <div className="grid grid-cols-2 gap-6">
                    <ClubInfoForm club={currentClub} />
                    <ClubContactForm club={currentClub} />
                </div>
            )}
            {activeTab === 'teams' && <ClubTeamsAdmin clubId={currentClub.id} />}
            {activeTab === 'invitations' && <div>Invitations</div>}
        </div>
    );
};

export default MyClub;