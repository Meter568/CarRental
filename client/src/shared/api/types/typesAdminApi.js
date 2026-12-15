import queryString from 'query-string';

import { httpClientAdmin } from '../clients';

export const getTypesForAdmin = (params) => httpClientAdmin.get(`/types?${queryString.stringify(params)}`);

export const getTypesForSelect = () => httpClientAdmin.get(`/types/select`);

export const createType = (body) => httpClientAdmin.post(`/types`, body);

export const updateType = (id, body) => httpClientAdmin.put(`/types/${id}`, body);

export const deleteType = (id) => httpClientAdmin.delete(`/types/${id}`);
