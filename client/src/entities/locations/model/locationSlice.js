import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import * as API from '../../../shared/api';

const LOCATION_SLICE_NAME = 'location';

const initialState = {
    locations: [],
    isFetching: false,
    error: null,
};

export const getLocationsForSelectThunk = createAsyncThunk(
    `${LOCATION_SLICE_NAME}/getLocationsForSelect`,
    async (payload, { rejectWithValue }) => {
        try {
            const { data } = await API.getLocationsForSelect();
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

const locationSlice = createSlice({
    name: LOCATION_SLICE_NAME,
    initialState,
    extraReducers: (builder) => {
        builder.addCase(getLocationsForSelectThunk.pending, setFetching);
        builder.addCase(getLocationsForSelectThunk.fulfilled, (state, { payload }) => {
            state.locations = payload;
            state.isFetching = false;
        });
        builder.addCase(getLocationsForSelectThunk.rejected, setError);
    },
});

const { reducer } = locationSlice;

export default reducer;
