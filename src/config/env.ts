import { POLAR_API_BASE_URL } from '@env';

// Local unified Laravel API (/api/v1). Use `adb reverse tcp:8000 tcp:8000` for USB phone.
const laravelLocalUrl = 'http://127.0.0.1:8000/api/v1';

export const API_BASE_URL = (
    POLAR_API_BASE_URL || laravelLocalUrl
).replace(/\/$/, '');
