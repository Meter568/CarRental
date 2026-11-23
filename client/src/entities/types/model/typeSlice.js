import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import * as API from '../../../shared/api';

const TYPE_SLICE_NAME = 'type';

const initialState = {
    types: [],
    isFetching: false,
    error: null,
};

export const getTypesThunk = createAsyncThunk(`${TYPE_SLICE_NAME}/getTypes`, async (payload, { rejectWithValue }) => {
    try {
        const { data } = await API.getTypes();
        return data;
    } catch (error) {
        return rejectWithValue(error);
    }
});

const setFetching = (state) => {
    state.isFetching = true;
    state.error = null;
};

const setError = (state, action) => {
    state.isFetching = false;
    state.error = action.payload;
};

const typeSlice = createSlice({
    name: TYPE_SLICE_NAME,
    initialState,
    extraReducers: (builder) => {
        builder.addCase(getTypesThunk.pending, setFetching);
        builder.addCase(getTypesThunk.fulfilled, (state, { payload }) => {
            state.types = payload;
            state.isFetching = false;
        });
        builder.addCase(getTypesThunk.rejected, setError);
    },
});

const { reducer } = typeSlice;

export default reducer;
