import queryString from 'query-string';

import { httpClientAdmin } from '../clients';

export const getAdmins = (params) => httpClientAdmin.get(`/admins?${queryString.stringify(params)}`);

export const setAdminBlocked = (id, isBlocked) => httpClientAdmin.patch(`/admins/${id}/block`, { isBlocked });

export const makeAdminUser = (id) => httpClientAdmin.patch(`/admins/${id}/make-user`);

export const deleteAdmin = (id) => httpClientAdmin.delete(`/admins/${id}`);

export const createAdmin = (userData) => httpClientAdmin.post('/admins', userData);

export const updateAdminByOwner = (id, adminData) => httpClientAdmin.put(`/admins/${id}`, adminData);
