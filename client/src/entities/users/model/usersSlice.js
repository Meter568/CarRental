import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import * as API from '../../../shared/api';

const USERS_SLICE_NAME = 'users';

const initialState = {
    users: [],
    total: 0,
    isFetching: false,
    error: null,
    fullName: '',
};

export const getUsersThunk = createAsyncThunk(
    `${USERS_SLICE_NAME}/getUsers`,
    async ({ page = 1, result = 5, fullName = '' } = {}, { rejectWithValue }) => {
        try {
            const params = { page, result };
            if (fullName.trim()) params.fullName = fullName.trim();

            const { data } = await API.getUsers({ page, result, fullName });
            return data;
        } catch (error) {
            return rejectWithValue(error.response?.data?.[0]?.message || 'Can not get users');
        }
    },
);

export const blockUserThunk = createAsyncThunk(
    `${USERS_SLICE_NAME}/blockUser`,
    async (payload, { rejectWithValue }) => {
        try {
            const { data } = await API.setUserBlocked(payload.id, payload.isBlocked);
            return data;
        } catch (error) {
            return rejectWithValue(error.response?.data?.[0]?.message || 'Can not block the selected user');
        }
    },
);

export const createUserThunk = createAsyncThunk(
    `${USERS_SLICE_NAME}/createUser`,
    async (payload, { rejectWithValue }) => {
        try {
            const { data } = await API.createUser(payload);
            return data;
        } catch (error) {
            return rejectWithValue(error.response?.data?.[0]?.message || 'Can not create user');
        }
    },
);

export const updateUserThunk = createAsyncThunk(
    `${USERS_SLICE_NAME}/updateUser`,
    async (payload, { rejectWithValue }) => {
        try {
            const { data } = await API.updateUserByAdmin(payload.id, payload.userData);
            return data;
        } catch (error) {
            return rejectWithValue(error.response?.data?.[0]?.message || 'Can not update user');
        }
    },
);

const usersSlice = createSlice({
    name: USERS_SLICE_NAME,
    initialState,
    reducers: {
        setFullName(state, { payload }) {
            state.fullName = payload;
        },
    },
    extraReducers: (builder) => {
        builder.addCase(getUsersThunk.pending, (state) => {
            state.isFetching = true;
            state.error = null;
        });
        builder.addCase(getUsersThunk.fulfilled, (state, { payload }) => {
            state.isFetching = false;
            state.users = payload.users;
            state.total = payload.total;
        });
        builder.addCase(getUsersThunk.rejected, (state, { payload }) => {
            state.isFetching = false;
            state.error = payload;
        });

        builder.addCase(blockUserThunk.pending, (state) => {
            state.isFetching = true;
            state.error = null;
        });
        builder.addCase(blockUserThunk.fulfilled, (state, { payload }) => {
            state.users = state.users.map((u) => (u.id === payload.id ? { ...u, isBlocked: payload.isBlocked } : u));
            state.isFetching = false;
        });
        builder.addCase(blockUserThunk.rejected, (state, { payload }) => {
            state.isFetching = false;
            state.error = payload;
        });

        builder.addCase(createUserThunk.pending, (state) => {
            state.isFetching = true;
            state.error = null;
        });
        builder.addCase(createUserThunk.fulfilled, (state, { payload }) => {
            state.users.push(payload);
            state.isFetching = false;
        });
        builder.addCase(createUserThunk.rejected, (state, { payload }) => {
            state.isFetching = false;
            state.error = payload;
        });

        builder.addCase(updateUserThunk.pending, (state) => {
            state.isFetching = false;
            state.error = null;
        });
        builder.addCase(updateUserThunk.fulfilled, (state, { payload }) => {
            state.users = state.users.map((u) => (u.id === payload.id ? payload : u));
            state.isFetching = false;
        });
        builder.addCase(updateUserThunk.rejected, (state, { payload }) => {
            state.isFetching = false;
            state.error = payload;
        });
    },
});

const { reducer, actions } = usersSlice;

export const { setFullName } = actions;

export default reducer;
