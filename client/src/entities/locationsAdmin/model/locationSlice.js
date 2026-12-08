import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import * as API from '../../../shared/api';

const LOCATION_ADMIN__SLICE_NAME = 'location';

const initialState = {
    locations: [],
    total: 0,
    isFetching: false,
    error: null,
};

export const getLocationsThunk = createAsyncThunk(
    `${LOCATION_ADMIN__SLICE_NAME}/getLocations`,
    async ({ page, result }, { rejectWithValue }) => {
        try {
            const params = { page, result };
            const { data } = await API.getLocations(params);
            return data;
        } catch (error) {
            return rejectWithValue(error.response.data.message);
        }
    },
);

export const updateLocationThunk = createAsyncThunk(
    `${LOCATION_ADMIN__SLICE_NAME}/updateLocation`,
    async ({ id, body }, { rejectWithValue }) => {
        try {
            const { data } = await API.updateLocation(id, body);
            return data;
        } catch (error) {
            return rejectWithValue(error.response.data[0].message);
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
    name: LOCATION_ADMIN__SLICE_NAME,
    initialState,
    extraReducers: (builder) => {
        builder.addCase(getLocationsThunk.pending, setFetching);
        builder.addCase(getLocationsThunk.fulfilled, (state, { payload }) => {
            state.locations = payload.locations;
            state.total = payload.total;
            state.isFetching = false;
        });
        builder.addCase(getLocationsThunk.rejected, setError);

        builder.addCase(updateLocationThunk.pending, setFetching);
        builder.addCase(updateLocationThunk.fulfilled, (state, { payload }) => {
            state.locations = state.locations.map((l) => (l.id === payload.id ? payload : l));
            state.isFetching = false;
        });
        builder.addCase(updateLocationThunk.rejected, setError);
    },
});

const { reducer } = locationSlice;

export default reducer;
