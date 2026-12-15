import { httpClient } from '../clients';

export const sendChangeEmailCode = () => httpClient.post('/users/change-email/send-code');

export const changeEmail = (body) => httpClient.post('/users/change-email', body);

export const updateUser = (body) => httpClient.put('/users/update', body);
