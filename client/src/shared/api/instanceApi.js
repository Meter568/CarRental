import axios from 'axios';
import { baseUrl } from '../config';
import queryString from 'query-string';

const httpClient = axios.create({
    baseURL: baseUrl,
    withCredentials: true,
});

httpClient.interceptors.request.use((config) => {
    const accessToken = localStorage.getItem('accessToken');
    if (accessToken) {
        config.headers.Authorization = `Bearer ${accessToken}`;
    }
    return config;
});

httpClient.interceptors.response.use(
    (config) => config,
    async (error) => {
        const originalRequest = error.config;

        if (error.response?.status === 401 && originalRequest && !originalRequest._isRetry) {
            originalRequest._isRetry = true;
            try {
                const response = await axios.get(`${baseUrl}/users/refresh`, { withCredentials: true });
                localStorage.setItem('accessToken', response.data.accessToken);
                return httpClient.request(originalRequest);
            } catch {
                localStorage.removeItem('accessToken');
                console.log('NOT AUTHORIZED');
            }
        }

        throw error;
    },
);

export const getCars = (params) => httpClient.get(`/cars?${queryString.stringify(params)}`);

export const getCarFilterOptions = () => httpClient.get('/cars/filter-options');

export const getFeaturedCars = () => httpClient.get('/cars/featured');

export const getCarById = (id) => httpClient.get(`/cars/${id}`);

export const getTypes = () => httpClient.get('/types');

export const loginUser = (data) => httpClient.post('/users/login', data);

export const registerUser = (data) => httpClient.post('/users/registration', data);

export const sendRegistrationCode = (email) => httpClient.post('/users/registration/send-code', { email });

export const refreshUser = () => httpClient.get('/users/refresh');

export const getAuthorizedUser = () => httpClient.get('/users/me');

export const logoutUser = () => httpClient.post('/users/logout');

export const updateUser = (body) => httpClient.put('/users/update', body);

export const getLocationsForSelect = () => httpClient.get('/locations/select');

export const createRental = (body) => httpClient.post(`/rentals`, body);

export const getRentals = () => httpClient.get(`/rentals`);
