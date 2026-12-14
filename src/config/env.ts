import { POLAR_API_BASE_URL } from '@env';

const productionFallback = 'https://polar-polinela.web.id/api/v1';

export const API_BASE_URL = (
    POLAR_API_BASE_URL || productionFallback
).replace(/\/$/, '');
