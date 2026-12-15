import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import * as API from '../../../shared/api';

const CAR_ADMIN_SLICE_NAME = 'carAdmin';

const initialState = {
    cars: [],
    total: 0,
    isFetching: false,
    error: null,
    model: '',
    brand: '',
    type: '',
    engine: '',
    transmission: '',
};

export const getCarsAdminThunk = createAsyncThunk(
    `${CAR_ADMIN_SLICE_NAME}/getCarsAdmin`,
    async ({ page, result, model, brand, type, engine, transmission }, { rejectWithValue }) => {
        try {
            const params = {
                page,
                result,
                model: model.trim(),
                brand: brand.trim(),
                type: type.trim(),
                engine: engine.trim(),
                transmission: transmission.trim(),
            };
            const { data } = await API.getCarsForAdmin(params);
            return data;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    },
);

export const changeAvailableCarThunk = createAsyncThunk(
    `${CAR_ADMIN_SLICE_NAME}/changeAvailableCar`,
    async (payload, { rejectWithValue }) => {
        try {
            const { data } = await API.changeAvailableCar(payload.id, { isAvailable: payload.isAvailable });
            return data;
        } catch (error) {
            return rejectWithValue(error.message || 'Can not change available car');
        }
    },
);

export const updateCarThunk = createAsyncThunk(
    `${CAR_ADMIN_SLICE_NAME}/updateCar`,
    async ({ id, formData }, { rejectWithValue }) => {
        try {
            const { data } = await API.updateCar(id, formData);
            return data;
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

const carAdminSlice = createSlice({
    name: CAR_ADMIN_SLICE_NAME,
    initialState,
    reducers: {
        setCarModel(state, { payload }) {
            state.model = payload;
        },
        setCarBrand(state, { payload }) {
            state.brand = payload;
        },
        setCarType(state, { payload }) {
            state.type = payload;
        },
        setCarEngine(state, { payload }) {
            state.engine = payload;
        },
        setCarTransmission(state, { payload }) {
            state.transmission = payload;
        },
    },
    extraReducers: (builder) => {
        builder.addCase(getCarsAdminThunk.pending, setFetching);
        builder.addCase(getCarsAdminThunk.fulfilled, (state, { payload }) => {
            state.isFetching = false;
            state.cars = payload.cars;
            state.total = payload.total;
        });
        builder.addCase(getCarsAdminThunk.rejected, setError);

        builder.addCase(changeAvailableCarThunk.pending, setFetching);
        builder.addCase(changeAvailableCarThunk.fulfilled, (state, { payload }) => {
            state.cars = state.cars.map((c) => (c.id === payload.id ? { ...c, isAvailable: payload.isAvailable } : c));
            state.isFetching = false;
        });
        builder.addCase(changeAvailableCarThunk.rejected, setError);

        builder.addCase(updateCarThunk.pending, setFetching);
        builder.addCase(updateCarThunk.fulfilled, (state, { payload }) => {
            state.cars = state.cars.map((c) => (c.id === payload.id ? payload : c));
            state.isFetching = false;
        });
        builder.addCase(updateCarThunk.rejected, setError);
    },
});

const { reducer, actions } = carAdminSlice;

export const { setCarModel, setCarBrand, setCarEngine, setCarType, setCarTransmission } = actions;

export default reducer;
