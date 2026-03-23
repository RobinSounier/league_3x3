import React, {useEffect} from 'react';
import ClubCard from "../../components/card/ClubCard.jsx";
import {useDispatch, useSelector} from "react-redux";
import {fetchClubs} from "../../store/Club/ClubSlice.jsx";
import PageLoader from "../../components/loader/PageLoader.jsx";
import Header from "../../components/UI/Header.jsx";

const Club = () => {

    const dispatch = useDispatch();

    useEffect(() => {
        void dispatch(fetchClubs());
    }, [dispatch]);

    const { loading, clubs } = useSelector((state) => state.club);

    if (loading) {
        return <PageLoader />;
    }
    return (
        <div>
            <Header p={'CLUB'} h1={'Club'} />
            {clubs.map((club) => (
                <ClubCard key={club.id} data={club} />
            ))}
        </div>
    );
};

export default Club;