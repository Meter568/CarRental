import { httpClient } from '../clients';

export const getTypes = () => httpClient.get('/types');
