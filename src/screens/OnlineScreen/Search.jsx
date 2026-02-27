import React, {useEffect} from 'react';
import {useDispatch} from "react-redux";
import {fetchResetSearch} from "../../store/tournament/tournamentSlice.jsx";
import SearchBar from "../../components/services/SearchBar.jsx";
import Header from "../../components/UI/Header.jsx";

const Search = () => {
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(fetchResetSearch());
    }, [dispatch]);

    return (
        <div>
            <Header p={'Recherche'} h1={'Recherche'} />
            <SearchBar />
        </div>
    );
};

export default Search;