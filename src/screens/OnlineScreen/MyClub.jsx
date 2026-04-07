import React, {useEffect, useState} from 'react';
import {useParams} from 'react-router-dom';
import {useDispatch, useSelector} from 'react-redux';
import {fetchClubById} from "../../store/Club/ClubSlice.jsx";
import PageLoader from "../../components/loader/PageLoader.jsx";
import ClubHeader from "../../components/club/Owner/ClubHeader.jsx";
import ClubInfoForm from "../../components/club/Owner/ClubInfoForm.jsx";
import ClubContactForm from "../../components/club/Owner/ClubContactForm.jsx";
import ClubTeamsAdmin from "../../components/club/Owner/ClubTeamsAdmin.jsx";
import ClubStatsBar from "../../components/club/Owner/ ClubStatsBar.jsx";
import Header from "../../components/UI/Header.jsx";
import ClubInviteLinks from "../../components/club/Owner/ClubInviteLinks.jsx"; // ✅ Fixed space

const TABS = [
    {key: 'infos', label: 'Infos du club'},
    {key: 'teams', label: 'Équipes'},
    {key: 'invitations', label: 'Invitations'},
];

const MyClub = () => {
    const {id} = useParams();
    const dispatch = useDispatch();
    const {loading, currentClub} = useSelector((state) => state.club);
    const [activeTab, setActiveTab] = useState('infos');

    const isValidId = id && id !== "null" && id !== "undefined";

    useEffect(() => {
        if (isValidId) void dispatch(fetchClubById(id));
    }, [dispatch, id, isValidId]);

    console.log(currentClub);

    if (!isValidId) return <p className={"text-4xl font-bold mt-20 text-white uppercase tracking-widest ml-8"}>Vous
        n'avez pas de club, merci de contacter un administrateur.</p>;
    if (loading) return <PageLoader/>;
    if (!currentClub) return null;

    // ✅ Fixed: proper JSX return, no object braces, no inline if()
    return (
        <>
            <Header h1={'mon club'} p={'club'} />
            <div className="p-6 text-white">
                <ClubHeader club={currentClub}/>
                <ClubStatsBar club={currentClub}/>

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
                        <ClubInfoForm club={currentClub}/>
                        <ClubContactForm club={currentClub}/>
                    </div>
                )}
                {activeTab === 'teams' && <ClubTeamsAdmin clubId={currentClub.id} />}
                {activeTab === 'invitations' && <ClubInviteLinks clubId={currentClub.id} teams={currentClub.teams}/>}
            </div>
        </>
    );
};

export default MyClub;