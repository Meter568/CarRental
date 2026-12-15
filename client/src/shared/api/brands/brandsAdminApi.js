import queryString from 'query-string';

import { httpClientAdmin } from '../clients';

export const getBrands = (params) => httpClientAdmin.get(`/brands?${queryString.stringify(params)}`);

export const getBrandsForSelect = () => httpClientAdmin.get(`/brands/select`);

export const createBrand = (body) => httpClientAdmin.post(`/brands`, body);

export const updateBrand = (id, body) => httpClientAdmin.put(`/brands/${id}`, body);

export const deleteBrand = (id) => httpClientAdmin.delete(`/brands/${id}`);
