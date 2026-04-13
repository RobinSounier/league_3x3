import React, {useEffect} from 'react';
import Header from "../../components/UI/Header.jsx";
import {useDispatch, useSelector} from "react-redux";
import {fetchTournamentOpen} from "../../store/tournament/tournamentSlice.jsx";
import PageLoader from "../../components/loader/PageLoader.jsx";
import TournamentCard from "../../components/card/TournamentCard.jsx";

const Tournament = () => {
    const dispatch = useDispatch();
    const { loading, tournament } = useSelector((state) => state.tournament);

    useEffect(() => {
        dispatch(fetchTournamentOpen());

    }, [dispatch]);


    if (loading) return <PageLoader />;

    return (
        <div>
            <Header p={'Accueil'} h1={'Tournois'} />


            <h2 className="text-sm text-white/40 uppercase tracking-widest mt-10 ml-8 mb-4">
                Tournois à venir
            </h2>
            {tournament && tournament.map(item => (
                <TournamentCard data={item} key={item.id} />
            ))}
        </div>
    );
};
export default Tournament;