import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import * as API from '../../../shared/api';

const ADMINS_SLICE_NAME = 'admins';

const initialState = {
    admins: [],
    total: 0,
    isFetching: false,
    error: null,
    fullName: '',
    email: '',
};

export const getAdminsThunk = createAsyncThunk(
    `${ADMINS_SLICE_NAME}/getAdmins`,
    async ({ page = 1, result = 5, fullName = '', email = '' } = {}, { rejectWithValue }) => {
        try {
            const params = { page, result };
            if (fullName.trim()) params.fullName = fullName.trim();
            if (email.trim()) params.email = email.trim();

            const { data } = await API.getAdmins(params);
            return data;
        } catch (error) {
            return rejectWithValue(error.message || 'Can not get admins');
        }
    },
);

export const blockAdminThunk = createAsyncThunk(
    `${ADMINS_SLICE_NAME}/blockAdmin`,
    async (payload, { rejectWithValue }) => {
        try {
            const { data } = await API.setAdminBlocked(payload.id, payload.isBlocked);
            return data;
        } catch (error) {
            return rejectWithValue(error.message || 'Can not block the selected admin');
        }
    },
);

export const updateAdminThunk = createAsyncThunk(
    `${ADMINS_SLICE_NAME}/updateAdmin`,
    async (payload, { rejectWithValue }) => {
        try {
            const { data } = await API.updateAdminByOwner(payload.id, payload.adminData);
            return data;
        } catch (error) {
            return rejectWithValue(error.message || 'Can not update admin');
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

const adminsSlice = createSlice({
    name: ADMINS_SLICE_NAME,
    initialState,
    reducers: {
        setAdminFullName(state, { payload }) {
            state.fullName = payload;
        },
        setAdminEmail(state, { payload }) {
            state.email = payload;
        },
    },
    extraReducers: (builder) => {
        builder.addCase(getAdminsThunk.pending, setFetching);
        builder.addCase(getAdminsThunk.fulfilled, (state, { payload }) => {
            state.isFetching = false;
            state.admins = payload.admins;
            state.total = payload.total;
        });
        builder.addCase(getAdminsThunk.rejected, setError);

        builder.addCase(blockAdminThunk.pending, setFetching);
        builder.addCase(blockAdminThunk.fulfilled, (state, { payload }) => {
            state.admins = state.admins.map((a) => (a.id === payload.id ? { ...a, isBlocked: payload.isBlocked } : a));
            state.isFetching = false;
        });
        builder.addCase(blockAdminThunk.rejected, setError);

        builder.addCase(updateAdminThunk.pending, setFetching);
        builder.addCase(updateAdminThunk.fulfilled, (state, { payload }) => {
            state.admins = state.admins.map((a) => (a.id === payload.id ? payload : a));
            state.isFetching = false;
        });
        builder.addCase(updateAdminThunk.rejected, setError);
    },
});

const { reducer, actions } = adminsSlice;

export const { setAdminFullName, setAdminEmail } = actions;

export default reducer;
