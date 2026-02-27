import { configureStore } from '@reduxjs/toolkit'
import tournamentReducer from './tournament/tournamentSlice.jsx'
import categoryReducer from './category/categorySlice.jsx';


export const store = configureStore({
    reducer: {
        tournament: tournamentReducer,
        category: categoryReducer

    },
})

export default store;