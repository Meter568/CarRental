import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import * as API from '../../../shared/api';

const TRANSMISSION_SLICE_NAME = 'transmission';

const initialState = {
    transmissions: [],
    total: 0,
    isFetching: false,
    error: null,
    title: '',
    transmissionsForSelect: [],
    isFetchingSelect: false,
    selectError: null,
};

export const getTransmissionsThunk = createAsyncThunk(
    `${TRANSMISSION_SLICE_NAME}/getTransmissions`,
    async ({ page, result, title }, { rejectWithValue }) => {
        try {
            const params = { page, result, title: title.trim() };
            const { data } = await API.getTransmissions(params);
            return data;
        } catch (error) {
            return rejectWithValue(error.response.data);
        }
    },
);

export const getTransmissionsForSelectThunk = createAsyncThunk(
    `${TRANSMISSION_SLICE_NAME}/getTransmissionsForSelect`,
    async (payload, { rejectWithValue }) => {
        try {
            const { data } = await API.getTransmissionsForSelect();
            return data;
        } catch (error) {
            return rejectWithValue(error.response.data);
        }
    },
);

export const updateTransmissionThunk = createAsyncThunk(
    `${TRANSMISSION_SLICE_NAME}/updateTransmission`,
    async ({ id, body }, { rejectWithValue }) => {
        try {
            const { data } = await API.updateTransmission(id, body);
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

const transmissionSlice = createSlice({
    name: TRANSMISSION_SLICE_NAME,
    initialState,
    reducers: {
        setTransmissionTitle(state, { payload }) {
            state.title = payload;
        },
    },
    extraReducers: (builder) => {
        builder.addCase(getTransmissionsThunk.pending, setFetching);
        builder.addCase(getTransmissionsThunk.fulfilled, (state, { payload }) => {
            state.isFetching = false;
            state.transmissions = payload.transmissions;
            state.total = payload.total;
        });
        builder.addCase(getTransmissionsThunk.rejected, setError);

        builder.addCase(getTransmissionsForSelectThunk.pending, (state) => {
            state.isFetchingSelect = true;
            state.selectError = null;
        });
        builder.addCase(getTransmissionsForSelectThunk.fulfilled, (state, { payload }) => {
            state.transmissionsForSelect = payload;
            state.isFetchingSelect = false;
        });
        builder.addCase(getTransmissionsForSelectThunk.rejected, (state, { payload }) => {
            state.selectError = payload;
            state.isFetchingSelect = false;
        });

        builder.addCase(updateTransmissionThunk.pending, setFetching);
        builder.addCase(updateTransmissionThunk.fulfilled, (state, { payload }) => {
            state.transmissions = state.transmissions.map((t) => (t.id === payload.id ? payload : t));
            state.isFetching = false;
        });
        builder.addCase(updateTransmissionThunk.rejected, setError);
    },
});

const { reducer, actions } = transmissionSlice;

export const { setTransmissionTitle } = actions;

export default reducer;
