import { configureStore } from '@reduxjs/toolkit'
import tournamentReducer from './tournament/tournamentSlice.jsx'
import categoryReducer from './category/categorySlice.jsx';
import playerStatsReducer from './PlayerStat/playerStatSlice.jsx';

export const store = configureStore({
    reducer: {
        tournament: tournamentReducer,
        category: categoryReducer,
        playerStats: playerStatsReducer,
    },
})

export default store;