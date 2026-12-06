import { POLAR_API_BASE_URL } from '@env';
import { Platform } from 'react-native';

const emulatorFallback = 'https://backend-polar.vercel.app';

export const API_BASE_URL = (POLAR_API_BASE_URL || emulatorFallback).replace(/\/$/, '');
