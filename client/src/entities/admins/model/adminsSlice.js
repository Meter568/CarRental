import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import * as API from '../../../shared/api';

const ADMINS_SLICE_NAME = 'admins';

const initialState = {
    admins: [],
    total: 0,
    isFetching: false,
    error: null,
    fullName: '',
};

export const getAdminsThunk = createAsyncThunk(
    `${ADMINS_SLICE_NAME}/getAdmins`,
    async ({ page = 1, result = 5, fullName = '' } = {}, { rejectWithValue }) => {
        try {
            const params = { page, result };
            if (fullName.trim()) params.fullName = fullName.trim();

            const { data } = await API.getAdmins({ page, result, fullName });
            return data;
        } catch (error) {
            return rejectWithValue(error.response?.data?.[0]?.message || 'Can not get admins');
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
            return rejectWithValue(error.response?.data?.[0]?.message || 'Can not block the selected admin');
        }
    },
);

export const createAdminThunk = createAsyncThunk(
    `${ADMINS_SLICE_NAME}/createAdmin`,
    async (payload, { rejectWithValue }) => {
        try {
            const { data } = await API.createAdmin(payload);
            return data;
        } catch (error) {
            const validationDetails = error.response?.data?.errors?.[0]?.details;
            const message =
                (Array.isArray(validationDetails) ? validationDetails.join(', ') : null) ||
                error.response?.data?.[0]?.message ||
                error.response?.data?.message ||
                'Can not create admin';
            return rejectWithValue(message);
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
            const validationDetails = error.response?.data?.errors?.[0]?.details;
            const message =
                (Array.isArray(validationDetails) ? validationDetails.join(', ') : null) ||
                error.response?.data?.[0]?.message ||
                error.response?.data?.message ||
                'Can not create admin';
            return rejectWithValue(message);
        }
    },
);

const adminsSlice = createSlice({
    name: ADMINS_SLICE_NAME,
    initialState,
    reducers: {
        setFullName(state, { payload }) {
            state.fullName = payload;
        },
    },
    extraReducers: (builder) => {
        builder.addCase(getAdminsThunk.pending, (state) => {
            state.isFetching = true;
            state.error = null;
        });
        builder.addCase(getAdminsThunk.fulfilled, (state, { payload }) => {
            state.isFetching = false;
            state.admins = payload.admins;
            state.total = payload.total;
        });
        builder.addCase(getAdminsThunk.rejected, (state, { payload }) => {
            state.isFetching = false;
            state.error = payload;
        });

        builder.addCase(blockAdminThunk.pending, (state) => {
            state.isFetching = true;
            state.error = null;
        });
        builder.addCase(blockAdminThunk.fulfilled, (state, { payload }) => {
            state.admins = state.admins.map((a) => (a.id === payload.id ? { ...a, isBlocked: payload.isBlocked } : a));
            state.isFetching = false;
        });
        builder.addCase(blockAdminThunk.rejected, (state, { payload }) => {
            state.isFetching = false;
            state.error = payload;
        });

        builder.addCase(createAdminThunk.pending, (state) => {
            state.isFetching = true;
            state.error = null;
        });
        builder.addCase(createAdminThunk.fulfilled, (state) => {
            state.isFetching = false;
        });
        builder.addCase(createAdminThunk.rejected, (state, { payload }) => {
            state.isFetching = false;
            state.error = payload;
        });

        builder.addCase(updateAdminThunk.pending, (state) => {
            state.isFetching = true;
            state.error = null;
        });
        builder.addCase(updateAdminThunk.fulfilled, (state, { payload }) => {
            state.admins = state.admins.map((a) => (a.id === payload.id ? payload : a));
            state.isFetching = false;
        });
        builder.addCase(updateAdminThunk.rejected, (state, { payload }) => {
            state.isFetching = false;
            state.error = payload;
        });
    },
});

const { reducer, actions } = adminsSlice;

export const { setFullName } = actions;

export default reducer;
