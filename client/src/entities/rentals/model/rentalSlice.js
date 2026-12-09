import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import * as API from '../../../shared/api';

const RENTAL_SLICE_NAME = 'rental';

const initialState = {
    rentals: [],
    total: 0,
    isFetching: false,
    error: null,
};

export const getRentalsThunk = createAsyncThunk(
    `${RENTAL_SLICE_NAME}/getRentals`,
    async ({ page, result }, { rejectWithValue }) => {
        try {
            const params = { page, result };
            const { data } = await API.getRentals(params);
            return data;
        } catch (error) {
            return rejectWithValue(error.response.data.message);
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

const rentalSlice = createSlice({
    name: RENTAL_SLICE_NAME,
    initialState,
    extraReducers: (builder) => {
        builder.addCase(getRentalsThunk.pending, setFetching);
        builder.addCase(getRentalsThunk.fulfilled, (state, { payload }) => {
            state.rentals = payload.rentals;
            state.total = payload.total;
            state.isFetching = false;
        });
        builder.addCase(getRentalsThunk.rejected, setError);
    },
});

const { reducer } = rentalSlice;

export default reducer;
