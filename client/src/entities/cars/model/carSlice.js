import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import * as API from '../../../shared/api';

const CAR_SLICE_NAME = 'car';

const initialState = {
    cars: [],
    total: 0,
    isFetching: false,
    error: null,
    filterOptions: { brands: [], types: [], engines: [], transmissions: [] },
    isFetchingFilterOptions: false,
    filterOptionsError: null,
    car: {},
    isFetchingCar: false,
    errorCar: null,
};

export const getCarsThunk = createAsyncThunk(
    `${CAR_SLICE_NAME}/getCars`,
    async ({ page, result, ...filters } = {}, { rejectWithValue }) => {
        try {
            const { data } = await API.getCars({ page, result, ...filters });
            return data;
        } catch (error) {
            return rejectWithValue(error);
        }
    },
);

export const getCarFilterOptionsThunk = createAsyncThunk(
    `${CAR_SLICE_NAME}/getCarFilterOptions`,
    async (payload, { rejectWithValue }) => {
        try {
            const { data } = await API.getCarFilterOptions();
            return data;
        } catch (error) {
            return rejectWithValue(error);
        }
    },
);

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
            state.cars = payload.cars;
            state.total = payload.total;
            state.isFetching = false;
        });
        builder.addCase(getCarsThunk.rejected, setError);

        builder.addCase(getCarFilterOptionsThunk.pending, (state) => {
            state.isFetchingFilterOptions = true;
            state.filterOptionsError = null;
        });
        builder.addCase(getCarFilterOptionsThunk.fulfilled, (state, { payload }) => {
            state.filterOptions = payload;
            state.isFetchingFilterOptions = false;
        });
        builder.addCase(getCarFilterOptionsThunk.rejected, (state, { payload }) => {
            state.filterOptionsError = payload;
            state.isFetchingFilterOptions = false;
        });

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
