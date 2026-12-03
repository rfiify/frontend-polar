import { POLAR_API_BASE_URL } from '@env';
import { Platform } from 'react-native';

const emulatorFallback =
    Platform.OS === 'ios' ? 'http://localhost:5000' : 'http://10.0.2.2:5000';

export const API_BASE_URL = (POLAR_API_BASE_URL || emulatorFallback).replace(/\/$/, '');
