import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import * as API from '../../../shared/api';

const CAR_SLICE_NAME = 'car';

const initialState = {
    cars: [],
    isFetching: false,
    error: null,
    car: {},
    isFetchingCar: false,
    errorCar: null,
};

export const getCarsThunk = createAsyncThunk(`${CAR_SLICE_NAME}/getCars`, async (payload, { rejectWithValue }) => {
    try {
        const { data } = await API.getCars();
        return data;
    } catch (error) {
        return rejectWithValue(error);
    }
});

export const getFeaturedCarsThunk = createAsyncThunk(
    `${CAR_SLICE_NAME}/getFeaturedCars`,
    async (payload, { rejectWithValue }) => {
        try {
            const { data } = await API.getFeaturedCars();
            return data;
        } catch (error) {
            return rejectWithValue(error);
        }
    },
);

export const getCarByIdThunk = createAsyncThunk(
    `${CAR_SLICE_NAME}/getCarById`,
    async (payload, { rejectWithValue }) => {
        try {
            const { data } = await API.getCarById(payload);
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

const setError = (state, action) => {
    state.isFetching = false;
    state.error = action.payload;
};

const carSlice = createSlice({
    name: CAR_SLICE_NAME,
    initialState,
    extraReducers: (builder) => {
        builder.addCase(getCarsThunk.pending, setFetching);
        builder.addCase(getCarsThunk.fulfilled, (state, { payload }) => {
            state.cars = payload;
            state.isFetching = false;
        });
        builder.addCase(getCarsThunk.rejected, setError);

        builder.addCase(getFeaturedCarsThunk.pending, setFetching);
        builder.addCase(getFeaturedCarsThunk.fulfilled, (state, { payload }) => {
            state.cars = payload;
            state.isFetching = false;
        });
        builder.addCase(getFeaturedCarsThunk.rejected, setError);

        builder.addCase(getCarByIdThunk.pending, (state) => {
            state.isFetchingCar = true;
            state.errorCar = null;
        });
        builder.addCase(getCarByIdThunk.fulfilled, (state, { payload }) => {
            state.car = payload;
            state.isFetchingCar = false;
        });
        builder.addCase(getCarByIdThunk.rejected, (state, { payload }) => {
            state.errorCar = payload.message;
            state.isFetchingCar = false;
        });
    },
});

const { reducer } = carSlice;

export default reducer;
