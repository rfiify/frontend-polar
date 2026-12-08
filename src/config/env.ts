import { API_BASE_URL as ENV_API_BASE_URL, POLAR_API_BASE_URL } from '@env';

const productionFallback = 'https://backend-polar.vercel.app';

export const API_BASE_URL = (
    ENV_API_BASE_URL || POLAR_API_BASE_URL || productionFallback
).replace(/\/$/, '');
