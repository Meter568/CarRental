import axios from 'axios';
import { baseUrlAdmin } from '../config';

const httpClient = axios.create({ baseURL: baseUrlAdmin });
