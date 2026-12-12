import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import * as API from '../../../shared/api';

const USERS_SLICE_NAME = 'users';

const initialState = {
    users: [],
    total: 0,
    isFetching: false,
    error: null,
    fullName: '',
    email: '',
};

export const getUsersThunk = createAsyncThunk(
    `${USERS_SLICE_NAME}/getUsers`,
    async ({ page = 1, result = 5, fullName = '', email = '' } = {}, { rejectWithValue }) => {
        try {
            const params = { page, result };
            if (fullName.trim()) params.fullName = fullName.trim();
            if (email.trim()) params.email = email.trim();

            const { data } = await API.getUsers(params);
            return data;
        } catch (error) {
            return rejectWithValue(error.message || 'Can not get users');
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
            return rejectWithValue(error.message || 'Can not block the selected user');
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
            return rejectWithValue(error.message || 'Can not update user');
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

const usersSlice = createSlice({
    name: USERS_SLICE_NAME,
    initialState,
    reducers: {
        setUserFullName(state, { payload }) {
            state.fullName = payload;
        },
        setUserEmail(state, { payload }) {
            state.email = payload;
        },
    },
    extraReducers: (builder) => {
        builder.addCase(getUsersThunk.pending, setFetching);
        builder.addCase(getUsersThunk.fulfilled, (state, { payload }) => {
            state.isFetching = false;
            state.users = payload.users;
            state.total = payload.total;
        });
        builder.addCase(getUsersThunk.rejected, setError);

        builder.addCase(blockUserThunk.pending, setFetching);
        builder.addCase(blockUserThunk.fulfilled, (state, { payload }) => {
            state.users = state.users.map((u) => (u.id === payload.id ? { ...u, isBlocked: payload.isBlocked } : u));
            state.isFetching = false;
        });
        builder.addCase(blockUserThunk.rejected, setError);

        builder.addCase(updateUserThunk.pending, setFetching);
        builder.addCase(updateUserThunk.fulfilled, (state, { payload }) => {
            state.users = state.users.map((u) => (u.id === payload.id ? payload : u));
            state.isFetching = false;
        });
        builder.addCase(updateUserThunk.rejected, setError);
    },
});

const { reducer, actions } = usersSlice;

export const { setUserFullName, setUserEmail } = actions;

export default reducer;
