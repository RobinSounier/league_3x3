import React, {useEffect, useState} from 'react';
import {useNavigate, useParams} from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTournamentDetails } from '../../store/tournament/tournamentSlice.jsx';
import Header from '../../components/UI/Header.jsx';
import { Marker } from 'react-leaflet';
import Map from '../../components/Map/Map.jsx';
import PopUp from '../../components/Map/PopUp.jsx';
import PageLoader from '../../components/loader/PageLoader.jsx';
import TournamentInfo from '../../components/tournament/TournamentInfo.jsx';
import TournamentRegistrations from '../../components/tournament/TournamentRegistrations.jsx';
import {useAuthContext} from "../../contexts/AuthContext.jsx";
import TournamentBracket from "../../components/tournament/TournamentBracket.jsx";
import {fetchClubByIri} from "../../store/Club/ClubSlice.jsx";

const TournamentDetail = () => {
    const dispatch = useDispatch();
    const { id } = useParams();
    const { roles, clubId } = useAuthContext();
    const isAdmin = roles?.includes('ROLE_ADMIN');
    const navigate = useNavigate();

    const { loading, tournamentDetails } = useSelector((state) => state.tournament);
    const [isOwner, setIsOwner] = useState(false);

    useEffect(() => {
        dispatch(fetchTournamentDetails(id));
    }, [dispatch, id]);

    const idClub = parseInt(tournamentDetails?.organizerClub.split('/').pop());


    useEffect(() => {
        if (idClub && clubId) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setIsOwner(clubId === idClub);
        }
    }, [clubId, idClub]);

    useEffect(() => {
        if (!loading && tournamentDetails) {
            if (tournamentDetails.status === 'en_attente' && !isAdmin) {
                navigate('/', { replace: true });
            }
        }
    }, [tournamentDetails, loading, isAdmin, navigate]);

    if (loading) return <PageLoader />;
    if (!tournamentDetails || !tournamentDetails.name) return null;

    return (
        <div className="min-h-screen bg-zinc-950">
            <Header p="Compétition" h1={tournamentDetails.name} />

            <div className="max-w-5xl mx-auto px-4 py-8 space-y-6">

                {/* Layout 2 colonnes sur desktop */}
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-start">

                    {/* Colonne gauche — infos */}
                    <div className="lg:col-span-2">
                        <TournamentInfo
                            tournament={tournamentDetails}
                            onStatusChange={() => dispatch(fetchTournamentDetails(id))}
                            registrationIds={tournamentDetails.tournamentRegistrations ?? []}
                        />
                    </div>

                    {/* Colonne droite — carte + équipes */}
                    <div className="lg:col-span-3 space-y-6">

                        {/* Carte */}
                        {tournamentDetails.latitude && tournamentDetails.longitude && (
                            <div className="bg-zinc-900 rounded-2xl overflow-hidden border border-zinc-800">
                                <div className="px-5 pt-4 pb-2 flex items-center gap-2">
                                    <span className="text-orange-400">📍</span>
                                    <span className="text-zinc-100 font-bold text-sm uppercase tracking-wider">Localisation</span>
                                </div>
                                <div className="px-5 pb-3">
                                    <p className="text-zinc-400 text-sm">{tournamentDetails.address}, {tournamentDetails.city}</p>
                                </div>
                                <div className="h-56 w-full">
                                    <Map
                                        latitude={tournamentDetails.latitude}
                                        longitude={tournamentDetails.longitude}
                                        zoom={15}
                                        scroll={false}
                                        height="100%"
                                        width="100%"
                                    >
                                        <Marker position={[tournamentDetails.latitude, tournamentDetails.longitude]}>
                                            <PopUp text={`
                                                <div style="font-family: system-ui;">
                                                    <div style="font-weight: 700; font-size: 13px; margin-bottom: 4px;">${tournamentDetails.name}</div>
                                                    <div style="font-size: 12px; color: #64748b;">${tournamentDetails.address}, ${tournamentDetails.city}</div>
                                                </div>
                                            `} />
                                        </Marker>
                                    </Map>
                                </div>
                            </div>
                        )}

                        {/* Équipes inscrites */}
                        <TournamentRegistrations
                            isOwner={isOwner}
                            tournament={tournamentDetails}
                            registrationIds={tournamentDetails.tournamentRegistrations ?? []
                        }
                        />
                    </div>
                </div>
                        <TournamentBracket tournament={tournamentDetails} isOwner={isOwner} />
            </div>
        </div>
    );
};

export default TournamentDetail;