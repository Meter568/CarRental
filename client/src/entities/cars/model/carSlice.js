import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import * as API from '../../../shared/api';

const CAR_SLICE_NAME = 'car';

const initialState = {
    cars: [],
    isFetching: false,
    error: null,
};

export const getCarsThunk = createAsyncThunk(`${CAR_SLICE_NAME}/getCars`, async (payload, { rejectWithValue }) => {
    try {
        const { data } = await API.getCars();
        return data;
    } catch (error) {
        return rejectWithValue(error);
    }
});

const setFetching = (state) => {
    state.isFetching = true;
    state.error = null;
};

const setError = (state, action) => {
    state.isFetching = false;
    state.error = action.payload;
};

const carSlice = createSlice({
    name: CAR_SLICE_NAME,
    initialState,
    extraReducers: (builder) => {
        builder.addCase(getCarsThunk.pending, setFetching);
        builder.addCase(getCarsThunk.fulfilled, (state, { payload }) => {
            state.cars = payload;
            state.isFetching = false;
        });
        builder.addCase(getCarsThunk.rejected, setError);
    },
});

const { reducer } = carSlice;

export default reducer;
