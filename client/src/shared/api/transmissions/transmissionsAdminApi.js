import queryString from 'query-string';

import { httpClientAdmin } from '../clients';

export const getTransmissions = (params) => httpClientAdmin.get(`/transmissions?${queryString.stringify(params)}`);

export const getTransmissionsForSelect = () => httpClientAdmin.get(`/transmissions/select`);

export const createTransmission = (body) => httpClientAdmin.post(`/transmissions`, body);

export const updateTransmission = (id, body) => httpClientAdmin.put(`/transmissions/${id}`, body);

export const deleteTransmission = (id) => httpClientAdmin.delete(`/transmissions/${id}`);
