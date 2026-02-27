import React, {useEffect} from 'react';
import {Marker, Popup} from "react-leaflet";
import Map from "../../components/Map/Map.jsx";
import PopUp from "../../components/Map/PopUp.jsx";
import {useDispatch, useSelector} from "react-redux";
import {fetchTournamentDetails} from "../../store/tournament/tournamentSlice.jsx";
import PageLoader from "../../components/loader/PageLoader.jsx";

const TournamentsMap = () => {
    // on recupère le hook dispatch
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(fetchTournamentDetails())

    }, [dispatch])

//on recupère les datas de l'artiste depuis le store
    const {loading, tournamentDetails} = useSelector((state) => state.tournament);


    console.log("TournamentsMap", tournamentDetails);


    return (
        loading ? <PageLoader/> :
            <>
                <h1>Map des tournois </h1>
                <Map zoom={8} height={'80vh'} latitude={43.709533} longitude={2.136333} scroll={true} width={'50vw'}>
                    {tournamentDetails && tournamentDetails.map(item => (
                        <Marker key={item.id} position={[item.latitude, item.longitude]}>
                            <PopUp text={`
                                <strong>${item.name}</strong><br/>
                                📍   ${item.city}<br/>
                                📅 ${new Date(item.startDate).toLocaleDateString('fr-FR')}<br/>
                                📄 ${item.description}
                              `}/>
                        </Marker>
                    ))}
                </Map>
            </>

    );
};

export default TournamentsMap;