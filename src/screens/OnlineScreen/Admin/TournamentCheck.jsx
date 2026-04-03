import React, {useEffect} from 'react';
import Header from "../../../components/UI/Header.jsx";
import {useDispatch, useSelector} from "react-redux";
import {fetchTournamentOpen, fetchTournamentToCheck} from "../../../store/tournament/tournamentSlice.jsx";
import PageLoader from "../../../components/loader/PageLoader.jsx";
import TournamentCard from "../../../components/card/TournamentCard.jsx";
import {useAuthContext} from "../../../contexts/AuthContext.jsx";

const TournamentCheck = () => {

    const dispatch = useDispatch();
    const { roles } = useAuthContext();
    const isAdmin = roles?.includes('ROLE_ADMIN') ;
    const { loading, tournament, pendingTournaments } = useSelector((state) => state.tournament);

    useEffect(() => {
        dispatch(fetchTournamentToCheck());
    }, [dispatch]);

    if (loading) {
        return <PageLoader />;
    }

    console.log(tournament);
    return (
        <div>
            <Header h1={'Gestion Compétition'} p={'Admin'} />
            {isAdmin && pendingTournaments?.length > 0 && (
                <>
                    <h2 className="text-sm text-amber-400 uppercase tracking-widest mt-10 ml-8 mb-4">
                        En attente de validation
                    </h2>
                    {pendingTournaments.map(item => (
                        <TournamentCard data={item} key={item.id} />
                    ))}
                </>
            )}
        </div>
    );
};

export default TournamentCheck;