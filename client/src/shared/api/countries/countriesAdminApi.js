import queryString from 'query-string';

import { httpClientAdmin } from '../clients';

export const getCountries = (params) => httpClientAdmin.get(`/countries?${queryString.stringify(params)}`);

export const getCountriesForSelect = () => httpClientAdmin.get(`/countries/select`);

export const createCountry = (body) => httpClientAdmin.post(`/countries`, body);

export const updateCountry = (id, body) => httpClientAdmin.put(`/countries/${id}`, body);

export const deleteCountry = (id) => httpClientAdmin.delete(`/countries/${id}`);
