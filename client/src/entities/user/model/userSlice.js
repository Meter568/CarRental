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
        localStorage.setItem('accessToken', data.accessToken);

        const { data: user } = await API.getAuthorizedUser(data.accessToken);
        return user;
    } catch (error) {
        return rejectWithValue(error.response?.data?.[0]?.message || 'Login failed');
    }
});

export const registerUserThunk = createAsyncThunk(
    `${USER_SLICE_NAME}/register`,
    async (payload, { rejectWithValue }) => {
        try {
            const { data } = await API.registerUser(payload);
            localStorage.setItem('accessToken', data.accessToken);

            const { data: user } = await API.getAuthorizedUser(data.accessToken);
            return user;
        } catch (error) {
            return rejectWithValue(error.response?.data?.[0]?.message || 'Registration failed');
        }
    },
);

export const refreshUserThunk = createAsyncThunk(`${USER_SLICE_NAME}/refresh`, async (_, { rejectWithValue }) => {
    try {
        const { data: user } = await API.getAuthorizedUser();
        return user;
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
    reducers: {
        setGuestSession: (state) => {
            state.isInitializing = false;
            state.isAuthenticated = false;
            state.data = {};
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder.addCase(loginUserThunk.pending, (state) => {
            state.isFetching = true;
            state.error = null;
        });
        builder.addCase(loginUserThunk.fulfilled, (state, { payload }) => {
            state.isFetching = false;
            state.isAuthenticated = true;
            state.data = payload;
        });
        builder.addCase(loginUserThunk.rejected, (state, { payload }) => {
            state.isFetching = false;
            state.isAuthenticated = false;
            state.error = payload;
        });

        builder.addCase(registerUserThunk.pending, (state) => {
            state.isFetching = true;
            state.error = null;
        });
        builder.addCase(registerUserThunk.fulfilled, (state, { payload }) => {
            state.isFetching = false;
            state.isAuthenticated = true;
            state.data = payload;
        });
        builder.addCase(registerUserThunk.rejected, (state, { payload }) => {
            state.isFetching = false;
            state.error = payload;
        });

        builder.addCase(refreshUserThunk.pending, (state) => {
            state.isInitializing = true;
        });
        builder.addCase(refreshUserThunk.fulfilled, (state, { payload }) => {
            state.isInitializing = false;
            state.isAuthenticated = true;
            state.data = payload;
            state.error = null;
        });
        builder.addCase(refreshUserThunk.rejected, (state) => {
            state.isInitializing = false;
            state.isAuthenticated = false;
            state.data = {};
        });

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

export const { setGuestSession } = userSlice.actions;

export default reducer;
