import queryString from 'query-string';

import { httpClientAdmin } from '../clients';

export const getRentalsForAdmin = (params) => httpClientAdmin.get(`/rentals?${queryString.stringify(params)}`);

export const changeRentalStatus = (id, status) => httpClientAdmin.patch(`/rentals/${id}/change-status`, status);

export const changePaymentStatus = (id, body) => httpClientAdmin.patch(`/rentals/${id}/change-payment-status`, body);

export const deleteRental = (id) => httpClientAdmin.delete(`/rentals/${id}`);

export const getTotalCountRentals = () => httpClientAdmin.get(`/rentals/count`);

export const getTotalCountPendingRentals = () => httpClientAdmin.get(`/rentals/count-pending`);

export const getTotalCountConfirmedRentals = () => httpClientAdmin.get(`/rentals/count-confirmed`);
