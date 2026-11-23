import axios from 'axios';
import { baseUrl } from '../config';

const httpClient = axios.create({ baseURL: baseUrl });

export const getCars = () => httpClient.get('/cars');

export const getTypes = () => httpClient.get('/types');
