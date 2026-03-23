import React, {useState} from 'react';
import {useSelector} from "react-redux";
import PlayerCard from "../card/Playercard.jsx";
import TournamentCard from "../card/TournamentCard.jsx";
import ClubCard from "../card/ClubCard.jsx";

const SearchView = ({word}) => {


    const [searchWord, setSearchWord] = useState(word);

    const {searchTournament, searchTeam, searchPlayer, searchClub} = useSelector((state) => state.tournament)

    const dataTournament = searchTournament.member
    const dataTeam = searchTeam.member
    const dataPlayer = searchPlayer.member
    const dataClub = searchClub.member



    return (
        <>
            {/*cas ou on a aucun résultat*/}
            {dataClub && dataClub?.length === 0
                && dataTeam && dataTeam?.length === 0
                && dataPlayer && dataPlayer?.length === 0
                && dataTournament && dataTournament?.length === 0 &&
                ( <h2 className={'font-bold text-3xl text-gray-400 text-left mt-10 mb-4 ml-4 truncate'}> {`Aucun résultat trouvé pour : ${searchWord}`}</h2>)
            }
            {dataTournament && dataTournament?.length > 0 ?
                (<h2 className={'ml-6 text-2xl font-bold text-gray-400 mb-6 mt-4'}>Tournois <span className={'text-gray-400'}>({dataTournament.length})</span></h2>)
                :
                null
            }
            <div className={'flex flex-wrap'}>
                {dataTournament && dataTournament.map((data, index) => (
                    <div className="p-3 m-3" key={`tournment_${index}`}>
                        <TournamentCard data={data} />
                    </div>
                ))}
            </div>
            {dataClub && dataClub?.length > 0 ?
                (<h2 className={'ml-6 text-2xl font-bold text-gray-400 mb-6'}>Club <span className={'text-gray-400'}>({dataClub.length})</span></h2>)
                :
                null
            }
            <div className={'flex flex-wrap'}>
                {dataClub && dataClub.map((data, index) => (
                    <div className="p-3 m-3" key={`club_${index}`}>
                        <ClubCard data={data} />
                    </div>
                ))}
            </div>
            {dataPlayer && dataPlayer?.length > 0 ?
                (<h2 className={'ml-6 text-2xl font-bold text-gray-400 mb-6'}>Joueur <span className={'text-gray-400'}>({dataPlayer.length})</span></h2>)
                :
                null
            }
            <div className={'flex flex-wrap'}>
                {dataPlayer && dataPlayer.map((data, index) => (
                    <PlayerCard key={`player_${index}`} data={data} />
                ))}
            </div>
            {dataTeam && dataTeam?.length > 0 ?
                (<h2 className={'ml-6 text-2xl font-bold text-gray-400 mb-6'}>Equipe <span className={'text-gray-400'}>({dataTeam.length})</span></h2>)
                :
                null
            }
            <div className={'flex flex-wrap'}>
                {dataTeam && dataTeam.map((data, index) => (
                    <div className="p-3 m-3" key={`team_${index}`}>
                        <p>on a des team</p>
                    </div>
                ))}
            </div>
        </>
    );
};

export default SearchView;