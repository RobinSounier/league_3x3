import React from 'react';
import Header from "../../components/UI/Header.jsx";
import NewTournamentForm from "../../components/tournament/NewTournamentForm.jsx";

const CreateTournament = () => {
    return (
        <div>
            <Header h1={'crée une compétition'} p={'compétition'}/>
            <NewTournamentForm />
        </div>
    );
};

export default CreateTournament;