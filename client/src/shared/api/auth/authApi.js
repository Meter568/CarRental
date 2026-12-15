import { httpClient } from '../clients';

export const loginUser = (data) => httpClient.post('/users/login', data);

export const registerUser = (data) => httpClient.post('/users/registration', data);

export const sendRegistrationCode = (email) => httpClient.post('/users/registration/send-code', { email });

export const sendForgetPasswordCode = (email) => httpClient.post('/users/reset/send-code', { email });

export const resetPassword = (body) => httpClient.post('/users/reset', body);

export const refreshUser = () => httpClient.get('/users/refresh');

export const getAuthorizedUser = () => httpClient.get('/users/me');

export const logoutUser = () => httpClient.post('/users/logout');
