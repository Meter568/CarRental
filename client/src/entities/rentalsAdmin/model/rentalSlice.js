import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import * as API from '../../../shared/api';

const RENTAL_ADMIN_SLICE_NAME = 'rentalAdmin';

const initialState = {
    rentals: [],
    total: 0,
    isFetching: false,
    error: null,
    id: '',
    email: '',
};

export const getRentalsForAdminThunk = createAsyncThunk(
    `${RENTAL_ADMIN_SLICE_NAME}/getRentalsForAdmin`,
    async ({ page, result, id, email }, { rejectWithValue }) => {
        try {
            const params = { page, result, id, email: (email ?? '').trim() };
            const { data } = await API.getRentalsForAdmin(params);
            return data;
        } catch (error) {
            console.log(error);
            return rejectWithValue(error.message);
        }
    },
);

export const changeRentalStatusThunk = createAsyncThunk(
    `${RENTAL_ADMIN_SLICE_NAME}/changeRentalStatus`,
    async ({ id, body }, { rejectWithValue }) => {
        try {
            await API.changeRentalStatus(id, body);
            return { id, body };
        } catch (error) {
            return rejectWithValue(error.message);
        }
    },
);

export const changePaymentStatusThunk = createAsyncThunk(
    `${RENTAL_ADMIN_SLICE_NAME}/changePaymentStatus`,
    async ({ id, body }, { rejectWithValue }) => {
        try {
            await API.changePaymentStatus(id, body);
            return { id, body };
        } catch (error) {
            return rejectWithValue(error.message);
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

const rentalSlice = createSlice({
    name: RENTAL_ADMIN_SLICE_NAME,
    initialState,
    reducers: {
        setRentalId(state, { payload }) {
            state.id = payload;
        },
        setRentalEmail(state, { payload }) {
            state.email = payload;
        },
    },
    extraReducers: (builder) => {
        builder.addCase(getRentalsForAdminThunk.pending, setFetching);
        builder.addCase(getRentalsForAdminThunk.fulfilled, (state, { payload }) => {
            state.rentals = payload.rentals;
            state.total = payload.total;
            state.isFetching = false;
        });
        builder.addCase(getRentalsForAdminThunk.rejected, setError);

        builder.addCase(changeRentalStatusThunk.pending, setFetching);
        builder.addCase(changeRentalStatusThunk.fulfilled, (state, { payload }) => {
            state.isFetching = false;
            state.rentals = state.rentals.map((r) =>
                r.id === payload.id ? { ...r, status: payload.body.status } : r,
            );
        });
        builder.addCase(changeRentalStatusThunk.rejected, setError);

        builder.addCase(changePaymentStatusThunk.pending, setFetching);
        builder.addCase(changePaymentStatusThunk.fulfilled, (state, { payload }) => {
            state.isFetching = false;
            state.rentals = state.rentals.map((r) =>
                r.id === payload.id ? { ...r, paymentStatus: payload.body.status } : r,
            );
        });
        builder.addCase(changePaymentStatusThunk.rejected, setError);
    },
});

const { reducer, actions } = rentalSlice;

export const { setRentalId, setRentalEmail } = actions;

export default reducer;
