import { baseUrl, baseUrlAdmin } from '../config';
import { createHttpClient } from './createHttpClient';

export const httpClient = createHttpClient({
    baseURL: baseUrl,
    refreshURL: `${baseUrl}/users/refresh`,
});

export const httpClientAdmin = createHttpClient({
    baseURL: baseUrlAdmin,
    refreshURL: `${baseUrl}/users/refresh`,
});
