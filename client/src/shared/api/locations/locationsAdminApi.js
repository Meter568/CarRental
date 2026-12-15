import queryString from 'query-string';

import { httpClientAdmin } from '../clients';

export const getLocations = (params) => httpClientAdmin.get(`/locations?${queryString.stringify(params)}`);

export const createLocation = (body) => httpClientAdmin.post(`/locations`, body);

export const updateLocation = (id, body) => httpClientAdmin.put(`/locations/${id}`, body);

export const deleteLocation = (id) => httpClientAdmin.delete(`/locations/${id}`);
