import React, { useEffect } from 'react';
import { Marker } from "react-leaflet";
import Map from "../../components/Map/Map.jsx";
import PopUp from "../../components/Map/PopUp.jsx";
import { useDispatch, useSelector } from "react-redux";
import { fetchTournamentOpen } from "../../store/tournament/tournamentSlice.jsx";
import PageLoader from "../../components/loader/PageLoader.jsx";
import {Link} from "react-router-dom";


const TournamentsMap = () => {
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(fetchTournamentOpen());
    }, [dispatch]);

    const { loading, tournament } = useSelector((state) => state.tournament);





    return (
        loading ? <PageLoader /> :
            <div className="flex flex-col h-screen w-[calc(100vw-224px)] bg-[#050505]">

                {/* Header */}
                <div className="px-8 py-5 border-b border-white/10 flex items-center gap-4">
                    <div>
                        <p className="text-[10px] text-blue-400 uppercase tracking-[4px] mb-1">Compétitions</p>
                        <h1
                            className="text-white uppercase text-2xl leading-none"
                            style={{ fontFamily: 'Impact, Arial Black, sans-serif', letterSpacing: '-0.5px' }}
                        >
                            Carte des tournois
                        </h1>
                    </div>
                    <div className="ml-auto text-xs text-white/30 uppercase tracking-widest">
                        {tournament?.length || 0} tournoi{tournament?.length > 1 ? 's' : ''}
                    </div>
                </div>

                {/* Map */}
                <div className="flex-1 relative">
                    <Map
                        zoom={8}
                        height="100%"
                        width="100%"
                        latitude={43.709533}
                        longitude={2.136333}
                        scroll={true}
                    >
                        {tournament && tournament.map(item => (
                            <Marker key={item.id} position={[item.latitude, item.longitude]}>
                                <Link to={`/competitions/${item.id}`}>
                                    <PopUp text={`
                                        <div style="font-family: system-ui; min-width: 200px;">
                                            <div style="font-weight: 700; font-size: 14px; color: #0f172a; margin-bottom: 8px; line-height: 1.3;">
                                                ${item.name}
                                            </div>
                                            <div style="display: flex; flex-direction: column; gap: 4px;">
                                                <span style="font-size: 12px; color: #64748b;">📍 ${item.city}</span>
                                                <span style="font-size: 12px; color: #64748b;">📅 ${new Date(item.startDate).toLocaleDateString('fr-FR')}</span>
                                                <span style="font-size: 12px; color: #64748b;">
                                                    ${item.description}
                                                </span>                                          
                                                <button class="bg-blue cursor-pointer p-3 border-2 border-blue-black rounded-lg font-bold">Accéder a la page du tournois</button>
                                            </div>
                                        </div>
                                    `}/>
                                </Link>
                            </Marker>
                        ))}
                    </Map>
                </div>

            </div>
    );
};

export default TournamentsMap;