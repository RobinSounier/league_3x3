import React, {useEffect} from 'react';
import Header from "../../components/UI/Header.jsx";
import {useDispatch, useSelector} from "react-redux";
import {fetchTournamentOpen, setTournament} from "../../store/tournament/tournamentSlice.jsx";
import PageLoader from "../../components/loader/PageLoader.jsx";
import TournamentCard from "../../components/card/TournamentCard.jsx";

const Tournament = () => {


    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(fetchTournamentOpen());
    }, [dispatch]);

    const { loading, tournament } = useSelector((state) => state.tournament);

    if (loading) {
        return <PageLoader />;
    }


    return (
        <div>
            <Header p={'Accueil'} h1={'Tournois'} />
            <h1 className='text-4xl font-bold mt-20 text-white uppercase tracking-widest ml-8'>
                Liste des tournois à venir
            </h1>
            {tournament && tournament.map(item => (
                <TournamentCard
                    data={item}
                    key={item.id}
                />
            ))};
        </div>
    );
};

export default Tournament;