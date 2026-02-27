import { configureStore } from '@reduxjs/toolkit'
import tournamentReducer from './tournament/tournamentSlice.jsx'

export const store = configureStore({
    reducer: {
        tournament: tournamentReducer
    },
})

export default store;