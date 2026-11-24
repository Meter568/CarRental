import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import * as API from '../../../shared/api';

const USER_SLICE_NAME = 'user';

const initialState = {
    data: {},
    isAuthenticated: false,
    isFetching: false,
    isInitializing: true,
    error: null,
};

export const loginUserThunk = createAsyncThunk(`${USER_SLICE_NAME}/login`, async (payload, { rejectWithValue }) => {
    try {
        const { data } = await API.loginUser(payload);
        return data;
    } catch (error) {
        return rejectWithValue(error.response?.data?.[0]?.message || 'Registration failed');
    }
});

export const registerUserThunk = createAsyncThunk(
    `${USER_SLICE_NAME}/register`,
    async (payload, { rejectWithValue }) => {
        try {
            const { data } = await API.registerUser(payload);
            return data;
        } catch (error) {
            return rejectWithValue(error.response?.data?.[0]?.message || 'Registration failed');
        }
    },
);

export const refreshUserThunk = createAsyncThunk(`${USER_SLICE_NAME}/refresh`, async (_, { rejectWithValue }) => {
    try {
        const { data } = await API.refreshUser();
        return data;
    } catch (error) {
        return rejectWithValue(error.response?.data?.[0]?.message || 'Session expired');
    }
});

export const logoutUserThunk = createAsyncThunk(`${USER_SLICE_NAME}/logout`, async () => {
    await API.logoutUser();
});

export const updateUserThunk = createAsyncThunk(
    `${USER_SLICE_NAME}/update`,
    async ({ formData, accessToken }, { rejectWithValue }) => {
        try {
            const { data } = await API.updateUser(formData, accessToken);
            return data;
        } catch (error) {
            return rejectWithValue(error.response?.data?.[0]?.message || 'Session expired');
        }
    },
);

const userSlice = createSlice({
    name: USER_SLICE_NAME,
    initialState,
    extraReducers: (builder) => {
        //login
        builder.addCase(loginUserThunk.pending, (state) => {
            state.isFetching = true;
            state.error = null;
        });
        builder.addCase(loginUserThunk.fulfilled, (state, { payload }) => {
            state.isFetching = false;
            state.isAuthenticated = true;
            state.data = payload.user;
        });
        builder.addCase(loginUserThunk.rejected, (state, { payload }) => {
            state.isFetching = false;
            state.error = payload;
        });
        //register
        builder.addCase(registerUserThunk.pending, (state) => {
            state.isFetching = true;
            state.error = null;
        });
        builder.addCase(registerUserThunk.fulfilled, (state, { payload }) => {
            state.isFetching = false;
            state.isAuthenticated = true;
            state.data = payload.user;
        });
        builder.addCase(registerUserThunk.rejected, (state, { payload }) => {
            state.isFetching = false;
            state.error = payload;
        });
        //refresh token
        builder.addCase(refreshUserThunk.pending, (state) => {
            state.isInitializing = true;
        });
        builder.addCase(refreshUserThunk.fulfilled, (state, { payload }) => {
            state.isInitializing = false;
            state.isAuthenticated = true;
            state.data = payload.user;
            state.error = null;
            localStorage.setItem('accessToken', payload.accessToken);
        });
        builder.addCase(refreshUserThunk.rejected, (state) => {
            state.isInitializing = false;
            state.isAuthenticated = false;
            state.data = {};
            localStorage.removeItem('accessToken');
        });
        // logout
        builder.addCase(logoutUserThunk.pending, (state) => {
            state.isFetching = true;
        });
        builder.addCase(logoutUserThunk.fulfilled, (state) => {
            state.isFetching = false;
            state.isAuthenticated = false;
            state.data = {};
            state.error = null;
            localStorage.removeItem('accessToken');
        });
        builder.addCase(logoutUserThunk.rejected, (state) => {
            state.isFetching = false;
            state.isAuthenticated = false;
            state.data = {};
            localStorage.removeItem('accessToken');
        });
        builder.addCase(updateUserThunk.pending, (state) => {
            state.isFetching = true;
            state.error = null;
        });
        builder.addCase(updateUserThunk.fulfilled, (state, { payload }) => {
            state.isFetching = false;
            state.data = payload;
        });
        builder.addCase(updateUserThunk.rejected, (state, { payload }) => {
            state.isFetching = false;
            state.error = payload;
        });
    },
});

const { reducer } = userSlice;

export default reducer;
