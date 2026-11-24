import axios from 'axios';
import { baseUrl } from '../config';

const httpClient = axios.create({
    baseURL: baseUrl,
    withCredentials: true,
});

export const getCars = () => httpClient.get('/cars');

export const getFeaturedCars = () => httpClient.get('/cars/featured');

export const getTypes = () => httpClient.get('/types');

export const loginUser = (data) => httpClient.post('/users/login', data);

export const registerUser = (data) => httpClient.post('/users/registration', data);

export const refreshUser = () => httpClient.post('/users/refresh');

export const logoutUser = () => httpClient.post('/users/logout');

export const updateUser = (body, accessToken) =>
    httpClient.put('/users/update', body, {
        headers: { Authorization: `Bearer ${accessToken}` },
    });
