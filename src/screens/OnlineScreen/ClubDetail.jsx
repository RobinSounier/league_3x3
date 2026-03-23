import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchClubBySlug } from '../../store/Club/ClubSlice.jsx';
import PageLoader from '../../components/loader/PageLoader.jsx';
import Header from '../../components/UI/Header.jsx';
import ClubInfo from '../../components/club/ClubInfo.jsx';
import ClubTeams from '../../components/club/ClubTeams.jsx';

const ClubDetail = () => {
    const { slug } = useParams();
    const dispatch = useDispatch();
    const { loading, currentClub } = useSelector((state) => state.club);

    useEffect(() => {
        void dispatch(fetchClubBySlug(slug));
    }, [dispatch, slug]);

    if (loading) return <PageLoader />;
    if (!currentClub) return null;

    return (
        <div className="min-h-screen bg-zinc-950">
            <Header p="Club" h1={currentClub.name} />

            <div className="max-w-5xl mx-auto px-4 py-8 space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-start">

                    {/* Colonne gauche — infos */}
                    <div className="lg:col-span-2">
                        <ClubInfo club={currentClub} />
                    </div>

                    {/* Colonne droite — équipes */}
                    <div className="lg:col-span-3 space-y-6">
                        <ClubTeams teamIris={currentClub.teams ?? []} />
                    </div>

                </div>
            </div>
        </div>
    );
};

export default ClubDetail;