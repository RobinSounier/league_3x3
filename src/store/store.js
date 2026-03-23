import { configureStore } from '@reduxjs/toolkit'
import tournamentReducer from './tournament/tournamentSlice.jsx'
import categoryReducer from './category/categorySlice.jsx';
import playerStatsReducer from './PlayerStat/playerStatSlice.jsx';
import clubReducer from './Club/ClubSlice.jsx';


export const store = configureStore({
    reducer: {
        tournament: tournamentReducer,
        category: categoryReducer,
        playerStats: playerStatsReducer,
        club: clubReducer
    },
})

export default store;