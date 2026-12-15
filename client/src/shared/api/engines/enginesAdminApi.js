import queryString from 'query-string';

import { httpClientAdmin } from '../clients';

export const getEngines = (params) => httpClientAdmin.get(`/engines?${queryString.stringify(params)}`);

export const getEnginesForSelect = () => httpClientAdmin.get(`/engines/select`);

export const createEngine = (body) => httpClientAdmin.post(`/engines`, body);

export const updateEngine = (id, body) => httpClientAdmin.put(`/engines/${id}`, body);

export const deleteEngine = (id) => httpClientAdmin.delete(`/engines/${id}`);
