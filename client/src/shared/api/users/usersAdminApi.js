import queryString from 'query-string';

import { httpClientAdmin } from '../clients';

export const getUsers = (params) => httpClientAdmin.get(`/users?${queryString.stringify(params)}`);

export const setUserBlocked = (id, isBlocked) => httpClientAdmin.patch(`/users/${id}/block`, { isBlocked });

export const makeUserAdmin = (id) => httpClientAdmin.patch(`/users/${id}/make-admin`);

export const deleteUser = (id) => httpClientAdmin.delete(`/users/${id}`);

export const createUser = (userData) => httpClientAdmin.post('/users', userData);

export const updateUserByAdmin = (id, userData) => httpClientAdmin.put(`/users/${id}`, userData);
