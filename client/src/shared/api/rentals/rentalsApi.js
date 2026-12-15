import queryString from 'query-string';

import { httpClient } from '../clients';

export const createRental = (body) => httpClient.post(`/rentals`, body);

export const getRentals = (params) => httpClient.get(`/rentals?${queryString.stringify(params)}`);
