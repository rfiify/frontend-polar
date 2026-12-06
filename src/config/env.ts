import { POLAR_API_BASE_URL } from '@env';
import { Platform } from 'react-native';

const emulatorFallback =
    Platform.OS === 'ios' ? 'http://localhost:5000' : 'https://polar-backend-production-7a6a.up.railway.app';

export const API_BASE_URL = (POLAR_API_BASE_URL || emulatorFallback).replace(/\/$/, '');
