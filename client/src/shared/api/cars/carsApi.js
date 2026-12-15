import queryString from 'query-string';

import { httpClient } from '../clients';

export const getCars = (params) => httpClient.get(`/cars?${queryString.stringify(params)}`);

export const getCarFilterOptions = () => httpClient.get('/cars/filter-options');

export const getFeaturedCars = () => httpClient.get('/cars/featured');

export const getCarById = (id) => httpClient.get(`/cars/${id}`);
