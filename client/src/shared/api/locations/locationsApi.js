import { httpClient } from '../clients';

export const getLocationsForSelect = () => httpClient.get('/locations/select');
