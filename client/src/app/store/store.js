import { configureStore } from '@reduxjs/toolkit';
import { carReducer } from '../../entities/cars';
import { typeReducer } from '../../entities/types';

export const store = configureStore({
    reducer: {
        carsData: carReducer,
        typesData: typeReducer,
    },
});
