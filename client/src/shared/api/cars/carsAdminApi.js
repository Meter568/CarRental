import queryString from 'query-string';

import { httpClientAdmin } from '../clients';

export const getCarsForAdmin = (params) => httpClientAdmin.get(`/cars?${queryString.stringify(params)}`);

export const createCar = (body) => httpClientAdmin.post(`/cars`, body);

export const updateCar = (id, body) => httpClientAdmin.put(`/cars/${id}`, body);

export const deleteCar = (id) => httpClientAdmin.delete(`/cars/${id}`);

export const getTotalCountCars = () => httpClientAdmin.get(`/cars/count`);

export const changeAvailableCar = (id, body) => httpClientAdmin.patch(`/cars/${id}/change-available`, body);
