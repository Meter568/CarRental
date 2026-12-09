import { configureStore } from '@reduxjs/toolkit';
import { carReducer } from '../../entities/cars';
import { typeReducer } from '../../entities/types';
import { userReducer } from '../../entities/user';
import { usersReducer } from '../../entities/users';
import { adminsReducer } from '../../entities/admins';
import { countryReducer } from '../../entities/countries';
import { brandReducer } from '../../entities/brands';
import { engineReducer } from '../../entities/engines';
import { transmissionReducer } from '../../entities/transmissions';
import { typeAdminReducer } from '../../entities/typesAdmin';
import { carAdminReducer } from '../../entities/carsAdmin';
import { locationReducer } from '../../entities/locations';
import { rentalReducer } from '../../entities/rentals';
import { locationAdminReducer } from '../../entities/locationsAdmin';
import { rentalAdminReducer } from '../../entities/rentalsAdmin';

export const store = configureStore({
    reducer: {
        carsData: carReducer,
        typesData: typeReducer,
        userData: userReducer,
        usersData: usersReducer,
        adminsData: adminsReducer,
        countriesData: countryReducer,
        brandsData: brandReducer,
        enginesData: engineReducer,
        transmissionsData: transmissionReducer,
        typesAdminData: typeAdminReducer,
        carsAdminData: carAdminReducer,
        locationsData: locationReducer,
        rentalsData: rentalReducer,
        locationsAdminData: locationAdminReducer,
        rentalsAdminData: rentalAdminReducer,
    },
});
