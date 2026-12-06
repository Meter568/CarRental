import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import * as API from '../../../shared/api';

const TYPE_ADMIN_SLICE_NAME = 'typeAdmin';

const initialState = {
    types: [],
    total: 0,
    isFetching: false,
    error: null,
    title: '',
    typesForSelect: [],
    isFetchingSelect: false,
    selectError: null,
};

export const getTypesAdminThunk = createAsyncThunk(
    `${TYPE_ADMIN_SLICE_NAME}/getTypesAdmin`,
    async ({ page, result, title }, { rejectWithValue }) => {
        try {
            const params = { page, result, title: title.trim() };
            const { data } = await API.getTypesForAdmin(params);
            return data;
        } catch (error) {
            return rejectWithValue(error.response.data);
        }
    },
);

export const getTypesForSelectThunk = createAsyncThunk(
    `${TYPE_ADMIN_SLICE_NAME}/getTypesForSelect`,
    async (payload, { rejectWithValue }) => {
        try {
            const { data } = await API.getTypesForSelect();
            return data;
        } catch (error) {
            return rejectWithValue(error.response.data);
        }
    },
);

export const updateTypeThunk = createAsyncThunk(
    `${TYPE_ADMIN_SLICE_NAME}/updateTypeAdmin`,
    async ({ id, formData }, { rejectWithValue }) => {
        try {
            const { data } = await API.updateType(id, formData);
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

const typeAdminSlice = createSlice({
    name: TYPE_ADMIN_SLICE_NAME,
    initialState,
    reducers: {
        setTypeTitle(state, { payload }) {
            state.title = payload;
        },
    },
    extraReducers: (builder) => {
        builder.addCase(getTypesAdminThunk.pending, setFetching);
        builder.addCase(getTypesAdminThunk.fulfilled, (state, { payload }) => {
            state.isFetching = false;
            state.types = payload.types;
            state.total = payload.total;
        });
        builder.addCase(getTypesAdminThunk.rejected, setError);

        builder.addCase(getTypesForSelectThunk.pending, (state) => {
            state.isFetchingSelect = true;
            state.selectError = null;
        });
        builder.addCase(getTypesForSelectThunk.fulfilled, (state, { payload }) => {
            state.typesForSelect = payload;
            state.isFetchingSelect = false;
        });
        builder.addCase(getTypesForSelectThunk.rejected, (state, { payload }) => {
            state.selectError = payload;
            state.isFetchingSelect = false;
        });

        builder.addCase(updateTypeThunk.pending, setFetching);
        builder.addCase(updateTypeThunk.fulfilled, (state, { payload }) => {
            state.types = state.types.map((t) => (t.id === payload.id ? payload : t));
            state.isFetching = false;
        });
        builder.addCase(updateTypeThunk.rejected, setError);
    },
});

const { reducer, actions } = typeAdminSlice;

export const { setTypeTitle } = actions;

export default reducer;
