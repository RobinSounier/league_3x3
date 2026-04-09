import React, {useState} from 'react';
import {useDispatch, useSelector} from "react-redux";
import {fetchSearch} from "../../store/tournament/tournamentSlice.jsx";
import {BiSearch} from "react-icons/bi";
import {FaSearch} from "react-icons/fa";
import PageLoader from "../loader/PageLoader.jsx";
import SearchView from "../UI/SearchView.jsx";

const SearchBar = () => {

    //on déclare nos state
    const [searchWord, setSearchWord] = useState('');
    const [errorMessage, setErrorMessage] = useState('');

    //on recupere le flag loading
    const {loading, searchTournament, searchTeam, searchPlayer, searchClub} = useSelector((state) => state.tournament)
    const dispatch = useDispatch();



    // méthode pour envoyer le formulare
    const handleSubmit = (event) => {
        event.preventDefault(); //BLOQUE LE COMPORTEMENT NATURE DUN FORMULAIRE

        const search = searchWord.trim();
        if (search === "") {
            setErrorMessage('Veuiller saisir un mot clé')
        } else if (search.length < 3) {
            setErrorMessage('Veuillez saisir au moins 3 caracteres');
        } else {
            setErrorMessage('');
            dispatch(fetchSearch(search));

        }
    }

    return (
        <>
            <div className="flex flex-col">
                <form onSubmit={handleSubmit} autoComplete={'off'} className={'p-2 text-gray-400 focus-within:text-gray-600'}>
                    <label className={'sr-only text-black'}>
                        Quel est votre recherche ?
                    </label>
                    <div className="flex justify-start items-center border-b border-green_top">
                        <BiSearch className={'w-5 h-5 ml-4'} />
                        <input
                            type="text"
                            className={'flex-1 bg-transparent border-none placeholder-gray-500 outline-none text-base text-white p-4'}
                            placeholder={'Rechercher un club, un tournois, joueur, ...'}
                            autoComplete={'off'} value={searchWord}
                            onChange={(event) => setSearchWord(event.target.value)}
                        />
                        <button type="submit" className={'bg-green_top hover:bg-green px-4 py-2 text-white p-4 font-bold rounded-full'}>
                            <FaSearch />
                        </button>
                    </div>
                </form>
                <p className="text-red-500 text-base w-full">{errorMessage}</p>
            </div>
            {loading ? <PageLoader/> : <SearchView word={searchWord} />}
        </>
    );
};

export default SearchBar;