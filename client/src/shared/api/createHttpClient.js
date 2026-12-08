import axios from 'axios';

const refreshPromises = new Map();

const getErrorMessage = (error, fallbackMessage = 'A request error occurred') => {
    const data = error.response?.data;

    if (Array.isArray(data)) {
        return data[0]?.message || fallbackMessage;
    }

    if (typeof data === 'string') {
        return data;
    }

    if (data?.message) {
        return data.message;
    }

    if (typeof data?.error === 'string') {
        return data.error;
    }

    const validationError = data?.errors?.[0];

    if (validationError?.message) {
        return validationError.message;
    }

    if (typeof validationError?.details === 'string') {
        return validationError.details;
    }

    if (Array.isArray(validationError?.details) && validationError.details.length) {
        return validationError.details.join(', ');
    }

    return fallbackMessage;
};

export const errorHandler = (error, fallbackMessage) => {
    if (!error.response) {
        error.status = 0;
        error.message = 'Server unavailable';
        return Promise.reject(error);
    }

    error.status = error.response.status;
    error.message = getErrorMessage(error, fallbackMessage);

    return Promise.reject(error);
};

export const createHttpClient = ({ baseURL, refreshURL }) => {
    const httpClient = axios.create({
        baseURL,
        withCredentials: true,
    });

    httpClient.interceptors.request.use(
        (config) => {
            const accessToken = localStorage.getItem('accessToken');

            if (accessToken) {
                config.headers.Authorization = `Bearer ${accessToken}`;
            }

            return config;
        },
        (error) => Promise.reject(error),
    );

    httpClient.interceptors.response.use(
        (response) => response,
        async (error) => {
            const originalRequest = error.config;
            const requestUrl = originalRequest?.url || '';
            const noRefreshUrls = [
                '/users/login',
                '/users/registration',
                '/users/registration/send-code',
                '/users/refresh',
            ];
            const shouldRefresh =
                error.response?.status === 401 &&
                originalRequest &&
                !originalRequest._isRetry &&
                !noRefreshUrls.some((url) => requestUrl.includes(url));

            if (shouldRefresh) {
                originalRequest._isRetry = true;

                try {
                    let refreshPromise = refreshPromises.get(refreshURL);

                    if (!refreshPromise) {
                        refreshPromise = axios
                            .get(refreshURL, { withCredentials: true })
                            .then((response) => {
                                const accessToken = response.data.accessToken;
                                localStorage.setItem('accessToken', accessToken);
                                return accessToken;
                            })
                            .finally(() => {
                                refreshPromises.delete(refreshURL);
                            });
                        refreshPromises.set(refreshURL, refreshPromise);
                    }

                    const accessToken = await refreshPromise;
                    originalRequest.headers = {
                        ...originalRequest.headers,
                        Authorization: `Bearer ${accessToken}`,
                    };

                    return httpClient.request(originalRequest);
                } catch (refreshError) {
                    const refreshStatus = refreshError.response?.status;

                    if (refreshStatus === 401 || refreshStatus === 403) {
                        localStorage.removeItem('accessToken');
                    }

                    return errorHandler(refreshError, 'Session expired. You need to log in again.');
                }
            }

            return errorHandler(error);
        },
    );

    return httpClient;
};
