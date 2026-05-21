// store/category/categorySlice.js
import { createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { API_ROOT } from "../../constants/apiConstants.js";

const categorySlice = createSlice({
    name: "category",
    initialState: {
        loading: false,
        categories: [],
    },
    reducers: {
        setLoading(state, action) {
            state.loading = action.payload;
        },
        setCategories(state, action) {
            state.categories = action.payload.member;
        }
    }
});

export const { setLoading, setCategories } = categorySlice.actions;

export const fetchCategories = () => async (dispatch) => {
    try {
        dispatch(setLoading(true));
        const token = localStorage.getItem('token');
        const response = await axios.get(`${API_ROOT}/api/categories`, {
            headers: { Authorization: `Bearer ${token}` }
        });
        dispatch(setCategories(response.data));
    } catch (error) {
        console.error('Erreur lors de la récupération des catégories', error);
    } finally {
        dispatch(setLoading(false));
    }
};

export default categorySlice.reducer;