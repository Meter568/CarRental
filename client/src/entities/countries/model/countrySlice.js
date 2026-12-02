import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import * as API from '../../../shared/api';

const COUNTRY_SLICE_NAME = 'country';

const initialState = {
    countries: [],
    total: 0,
    isFetching: false,
    error: null,
};

export const getCountriesThunk = createAsyncThunk(
    `${COUNTRY_SLICE_NAME}/getCountries`,
    async ({ page, result }, { rejectWithValue }) => {
        try {
            const params = { page, result };
            const { data } = await API.getCountries(params);
            return data;
        } catch (error) {
            console.log(error);
            return rejectWithValue(error);
        }
    },
);

export const updateCountryThunk = createAsyncThunk(
    `${COUNTRY_SLICE_NAME}/updateCountry`,
    async ({ id, body }, { rejectWithValue }) => {
        try {
            const { data } = await API.updateCountry(id, body);
            return data;
        } catch (error) {
            return rejectWithValue(error.response.data);
        }
    },
);

const setFetching = (state) => {
    state.isFetching = true;
    state.error = null;
};

const setError = (state, { payload }) => {
    state.isFetching = false;
    state.error = payload;
};

const countrySlice = createSlice({
    name: COUNTRY_SLICE_NAME,
    initialState,
    extraReducers: (builder) => {
        builder.addCase(getCountriesThunk.pending, setFetching);
        builder.addCase(getCountriesThunk.fulfilled, (state, { payload }) => {
            state.isFetching = false;
            state.countries = payload.countries;
            state.total = payload.total;
        });
        builder.addCase(getCountriesThunk.rejected, setError);

        builder.addCase(updateCountryThunk.pending, setFetching);
        builder.addCase(updateCountryThunk.fulfilled, (state, { payload }) => {
            state.countries = state.countries.map((c) => (c.id === payload.id ? payload : c));
            state.isFetching = false;
        });
        builder.addCase(updateCountryThunk.rejected, setError);
    },
});

const { reducer } = countrySlice;

export default reducer;
