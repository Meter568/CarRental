import axios from 'axios';
import queryString from 'query-string';
import { baseUrl, baseUrlAdmin } from '../config';

const httpClientAdmin = axios.create({ baseURL: baseUrlAdmin, withCredentials: true });

httpClientAdmin.interceptors.request.use((config) => {
    const accessToken = localStorage.getItem('accessToken');
    if (accessToken) {
        config.headers.Authorization = `Bearer ${accessToken}`;
    }
    return config;
});

httpClientAdmin.interceptors.response.use(
    (config) => config,
    async (error) => {
        const originalRequest = error.config;

        if (error.response?.status === 401 && originalRequest && !originalRequest._isRetry) {
            originalRequest._isRetry = true;
            try {
                const response = await axios.get(`${baseUrl}/users/refresh`, { withCredentials: true });
                localStorage.setItem('accessToken', response.data.accessToken);
                return httpClientAdmin.request(originalRequest);
            } catch {
                localStorage.removeItem('accessToken');
                console.log('NOT AUTHORIZED');
            }
        }

        throw error;
    },
);

// Manage users
export const getUsers = (params) => httpClientAdmin.get(`/users?${queryString.stringify(params)}`);

export const setUserBlocked = (id, isBlocked) => httpClientAdmin.patch(`/users/${id}/block`, { isBlocked });

export const makeUserAdmin = (id) => httpClientAdmin.patch(`/users/${id}/make-admin`);

export const deleteUser = (id) => httpClientAdmin.delete(`/users/${id}`);

export const createUser = (userData) => httpClientAdmin.post('/users', userData);

export const updateUserByAdmin = (id, userData) => httpClientAdmin.put(`/users/${id}`, userData);

// Manage admins
export const getAdmins = (params) => httpClientAdmin.get(`/admins?${queryString.stringify(params)}`);

export const setAdminBlocked = (id, isBlocked) => httpClientAdmin.patch(`/admins/${id}/block`, { isBlocked });

export const makeAdminUser = (id) => httpClientAdmin.patch(`/admins/${id}/make-user`);

export const deleteAdmin = (id) => httpClientAdmin.delete(`/admins/${id}`);

export const createAdmin = (userData) => httpClientAdmin.post('/admins', userData);

export const updateAdminByOwner = (id, adminData) => httpClientAdmin.put(`/admins/${id}`, adminData);

// Manage countries
export const getCountries = (params) => httpClientAdmin.get(`/countries?${queryString.stringify(params)}`);

export const getCountriesForSelect = () => httpClientAdmin.get(`/countries/select`);

export const createCountry = (body) => httpClientAdmin.post(`/countries`, body);

export const updateCountry = (id, body) => httpClientAdmin.put(`/countries/${id}`, body);

export const deleteCountry = (id) => httpClientAdmin.delete(`/countries/${id}`);

//Manage brands
export const getBrands = (params) => httpClientAdmin.get(`/brands?${queryString.stringify(params)}`);

export const getBrandsForSelect = () => httpClientAdmin.get(`/brands/select`);

export const createBrand = (body) => httpClientAdmin.post(`/brands`, body);

export const updateBrand = (id, body) => httpClientAdmin.put(`/brands/${id}`, body);

export const deleteBrand = (id) => httpClientAdmin.delete(`/brands/${id}`);

// Manage engines
export const getEngines = (params) => httpClientAdmin.get(`/engines?${queryString.stringify(params)}`);

export const getEnginesForSelect = () => httpClientAdmin.get(`/engines/select`);

export const createEngine = (body) => httpClientAdmin.post(`/engines`, body);

export const updateEngine = (id, body) => httpClientAdmin.put(`/engines/${id}`, body);

export const deleteEngine = (id) => httpClientAdmin.delete(`/engines/${id}`);

// Manage transmissions
export const getTransmissions = (params) => httpClientAdmin.get(`/transmissions?${queryString.stringify(params)}`);

export const getTransmissionsForSelect = () => httpClientAdmin.get(`/transmissions/select`);

export const createTransmission = (body) => httpClientAdmin.post(`/transmissions`, body);

export const updateTransmission = (id, body) => httpClientAdmin.put(`/transmissions/${id}`, body);

export const deleteTransmission = (id) => httpClientAdmin.delete(`/transmissions/${id}`);

// Manage types
export const getTypesForAdmin = (params) => httpClientAdmin.get(`/types?${queryString.stringify(params)}`);

export const getTypesForSelect = () => httpClientAdmin.get(`/types/select`);

export const createType = (body) => httpClientAdmin.post(`/types`, body);

export const updateType = (id, body) => httpClientAdmin.put(`/types/${id}`, body);

export const deleteType = (id) => httpClientAdmin.delete(`/types/${id}`);

// Manage cars
export const getCarsForAdmin = (params) => httpClientAdmin.get(`/cars?${queryString.stringify(params)}`);

export const createCar = (body) => httpClientAdmin.post(`/cars`, body);

export const updateCar = (id, body) => httpClientAdmin.put(`/cars/${id}`, body);

export const deleteCar = (id) => httpClientAdmin.delete(`/cars/${id}`);

// Manage locations
export const getLocations = (params) => httpClientAdmin.get(`/locations?${queryString.stringify(params)}`);

export const createLocation = (body) => httpClientAdmin.post(`/locations`, body);

export const updateLocation = (id, body) => httpClientAdmin.put(`/locations/${id}`, body);

export const deleteLocation = (id) => httpClientAdmin.delete(`/locations/${id}`);
