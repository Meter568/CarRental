import { configureStore } from '@reduxjs/toolkit';
import { carReducer } from '../../entities/cars';
import { typeReducer } from '../../entities/types';
import { userReducer } from '../../entities/user';

export const store = configureStore({
    reducer: {
        carsData: carReducer,
        typesData: typeReducer,
        userData: userReducer,
    },
});
