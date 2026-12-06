import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import * as API from '../../../shared/api';

const ENGINE_SLICE_NAME = 'engine';

const initialState = {
    engines: [],
    total: 0,
    isFetching: false,
    error: null,
    title: '',
    enginesForSelect: [],
    isFetchingSelect: false,
    selectError: null,
};

export const getEnginesThunk = createAsyncThunk(
    `${ENGINE_SLICE_NAME}/getEngines`,
    async ({ page, result, title }, { rejectWithValue }) => {
        try {
            const params = { page, result, title: title.trim() };
            const { data } = await API.getEngines(params);
            return data;
        } catch (error) {
            return rejectWithValue(error.response.data);
        }
    },
);

export const getEnginesForSelectThunk = createAsyncThunk(
    `${ENGINE_SLICE_NAME}/getEnginesForSelect`,
    async (payload, { rejectWithValue }) => {
        try {
            const { data } = await API.getEnginesForSelect();
            return data;
        } catch (error) {
            return rejectWithValue(error.response.data);
        }
    },
);

export const updateEngineThunk = createAsyncThunk(
    `${ENGINE_SLICE_NAME}/updateEngine`,
    async ({ id, body }, { rejectWithValue }) => {
        try {
            const { data } = await API.updateEngine(id, body);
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

const engineSlice = createSlice({
    name: ENGINE_SLICE_NAME,
    initialState,
    reducers: {
        setEngineTitle(state, { payload }) {
            state.title = payload;
        },
    },
    extraReducers: (builder) => {
        builder.addCase(getEnginesThunk.pending, setFetching);
        builder.addCase(getEnginesThunk.fulfilled, (state, { payload }) => {
            state.isFetching = false;
            state.engines = payload.engines;
            state.total = payload.total;
        });
        builder.addCase(getEnginesThunk.rejected, setError);

        builder.addCase(getEnginesForSelectThunk.pending, (state) => {
            state.isFetchingSelect = true;
            state.selectError = null;
        });
        builder.addCase(getEnginesForSelectThunk.fulfilled, (state, { payload }) => {
            state.enginesForSelect = payload;
            state.isFetchingSelect = false;
        });
        builder.addCase(getEnginesForSelectThunk.rejected, (state, { payload }) => {
            state.selectError = payload;
            state.isFetchingSelect = false;
        });

        builder.addCase(updateEngineThunk.pending, setFetching);
        builder.addCase(updateEngineThunk.fulfilled, (state, { payload }) => {
            state.engines = state.engines.map((e) => (e.id === payload.id ? payload : e));
            state.isFetching = false;
        });
        builder.addCase(updateEngineThunk.rejected, setError);
    },
});

const { reducer, actions } = engineSlice;

export const { setEngineTitle } = actions;

export default reducer;
