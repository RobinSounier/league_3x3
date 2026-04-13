import React, {useEffect} from 'react';
import {useDispatch, useSelector} from "react-redux";
import PageLoader from "../../components/loader/PageLoader.jsx";
import Header from "../../components/UI/Header.jsx";
import TournamentCard from "../../components/card/TournamentCard.jsx";
import {fetchTournamentRegistration} from "../../store/tournament/tournamentSlice.jsx";

const MyRegistration = () => {
    const dispatch = useDispatch();
    const { loading, tournamentRegistration } = useSelector((state) => state.tournament);

    useEffect(() => {
        dispatch(fetchTournamentRegistration());
    }, [dispatch]);

    if (loading) return <PageLoader />;

    return (
        <div>
            <Header p={'cOMPÉTITION'} h1={'MES INSCRIPTIONs'} />


            <h2 className="text-sm text-white/40 uppercase tracking-widest mt-10 ml-8 mb-4">
                Tournois auqelle vos équipes sont inscrite
            </h2>
            {tournamentRegistration && tournamentRegistration.map(item => (
                <TournamentCard data={item} key={item.id} />
            ))}
        </div>
    );
};

export default MyRegistration;