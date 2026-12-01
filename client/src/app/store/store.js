import { configureStore } from '@reduxjs/toolkit';
import { carReducer } from '../../entities/cars';
import { typeReducer } from '../../entities/types';
import { userReducer } from '../../entities/user';
import { usersReducer } from '../../entities/users';
import { adminsReducer } from '../../entities/admins';

export const store = configureStore({
    reducer: {
        carsData: carReducer,
        typesData: typeReducer,
        userData: userReducer,
        usersData: usersReducer,
        adminsData: adminsReducer,
    },
});
