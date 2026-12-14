import { createHttpClient } from './createHttpClient';
import { baseUrl } from '../config';
import queryString from 'query-string';

const httpClient = createHttpClient({
    baseURL: baseUrl,
    refreshURL: `${baseUrl}/users/refresh`,
});

export const getCars = (params) => httpClient.get(`/cars?${queryString.stringify(params)}`);

export const getCarFilterOptions = () => httpClient.get('/cars/filter-options');

export const getFeaturedCars = () => httpClient.get('/cars/featured');

export const getCarById = (id) => httpClient.get(`/cars/${id}`);

export const getTypes = () => httpClient.get('/types');

export const loginUser = (data) => httpClient.post('/users/login', data);

export const registerUser = (data) => httpClient.post('/users/registration', data);

export const sendRegistrationCode = (email) => httpClient.post('/users/registration/send-code', { email });

export const sendForgetPasswordCode = (email) => httpClient.post('/users/reset/send-code', { email });

export const sendChangeEmailCode = () => httpClient.post('/users/change-email/send-code');

export const resetPassword = (body) => httpClient.post('/users/reset', body);

export const changeEmail = (body) => httpClient.post('/users/change-email', body);

export const refreshUser = () => httpClient.get('/users/refresh');

export const getAuthorizedUser = () => httpClient.get('/users/me');

export const logoutUser = () => httpClient.post('/users/logout');

export const updateUser = (body) => httpClient.put('/users/update', body);

export const getLocationsForSelect = () => httpClient.get('/locations/select');

export const createRental = (body) => httpClient.post(`/rentals`, body);

export const getRentals = (params) => httpClient.get(`/rentals?${queryString.stringify(params)}`);
