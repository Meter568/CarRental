import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import * as API from '../../../shared/api';

const BRAND_SLICE_NAME = 'brand';

const initialState = {
    brands: [],
    total: 0,
    isFetching: false,
    error: null,
    title: '',
    country: '',
    brandsForSelect: [],
    isFetchingSelect: false,
    selectError: null,
};

export const getBrandsThunk = createAsyncThunk(
    `${BRAND_SLICE_NAME}/getBrands`,
    async ({ page, result, title = '', country = '' }, { rejectWithValue }) => {
        try {
            const params = { page, result, title: title.trim(), country: country.trim() };
            const { data } = await API.getBrands(params);
            return data;
        } catch (error) {
            return rejectWithValue(error.response.data);
        }
    },
);

export const getBrandsForSelectThunk = createAsyncThunk(
    `${BRAND_SLICE_NAME}/getBrandsForSelect`,
    async (payload, { rejectWithValue }) => {
        try {
            const { data } = await API.getBrandsForSelect();
            return data;
        } catch (error) {
            return rejectWithValue(error.response.data);
        }
    },
);

export const updateBrandThunk = createAsyncThunk(
    `${BRAND_SLICE_NAME}/updateBrand`,
    async ({ id, body }, { rejectWithValue }) => {
        try {
            const { data } = await API.updateBrand(id, body);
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

const setError = (state, { payload }) => {
    state.isFetching = false;
    state.error = payload;
};

const brandSlice = createSlice({
    name: BRAND_SLICE_NAME,
    initialState,
    reducers: {
        setBrandTitle(state, { payload }) {
            state.title = payload;
        },
        setBrandCountry(state, { payload }) {
            state.country = payload;
        },
    },
    extraReducers: (builder) => {
        builder.addCase(getBrandsThunk.pending, setFetching);
        builder.addCase(getBrandsThunk.fulfilled, (state, { payload }) => {
            state.isFetching = false;
            state.brands = payload.brands;
            state.total = payload.total;
        });
        builder.addCase(getBrandsThunk.rejected, setError);

        builder.addCase(getBrandsForSelectThunk.pending, (state) => {
            state.isFetchingSelect = true;
            state.selectError = null;
        });
        builder.addCase(getBrandsForSelectThunk.fulfilled, (state, { payload }) => {
            state.brandsForSelect = payload;
            state.isFetchingSelect = false;
        });
        builder.addCase(getBrandsForSelectThunk.rejected, (state, { payload }) => {
            state.selectError = payload;
            state.isFetchingSelect = false;
        });

        builder.addCase(updateBrandThunk.pending, setFetching);
        builder.addCase(updateBrandThunk.fulfilled, (state, { payload }) => {
            state.brands = state.brands.map((b) => (b.id === payload.id ? payload : b));
            state.isFetching = false;
        });
        builder.addCase(updateBrandThunk.rejected, setError);
    },
});

const { reducer, actions } = brandSlice;

export const { setBrandTitle, setBrandCountry } = actions;

export default reducer;
