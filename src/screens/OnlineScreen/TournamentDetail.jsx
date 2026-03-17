import React, {useEffect} from 'react';
import {useParams} from "react-router-dom";
import Header from "../../components/UI/Header.jsx";
import {useDispatch, useSelector} from "react-redux";
import {fetchTournamentDetails} from "../../store/tournament/tournamentSlice.jsx";
import PageLoader from "../../components/loader/PageLoader.jsx";

const TournamentDetail = () => {

    const dispatch = useDispatch();

    //hook pour recupere les parametre passer dans l'url
    const params = useParams();

    const {id} = params;

    useEffect(() => {
        dispatch(fetchTournamentDetails(id));
    }, [dispatch, id]);

    const { loading, tournamentDetails } = useSelector((state) => state.tournament);

    if (loading) {
        return <PageLoader />;
    }



    console.log(tournamentDetails)
    return (
        <div>
            <Header p={"Compétition"} h1={tournamentDetails?.name} />
        </div>
    );
};

export default TournamentDetail;