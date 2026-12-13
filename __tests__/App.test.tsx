/**
 * @format
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import App from '../App';

jest.mock('react-native-keychain', () => ({
  __esModule: true,
  default: {
    setGenericPassword: jest.fn(async () => true),
    getGenericPassword: jest.fn(async () => false),
    resetGenericPassword: jest.fn(async () => true),
  },
}));

jest.mock('@react-native-async-storage/async-storage', () => ({
  __esModule: true,
  default: {
    getItem: jest.fn(async () => null),
    setItem: jest.fn(async () => null),
    removeItem: jest.fn(async () => null),
  },
}));

jest.mock('@react-native-documents/picker', () => ({
  __esModule: true,
  pick: jest.fn(async () => null),
  types: { pdf: 'application/pdf', images: 'image/*', zip: 'application/zip' },
}));

jest.mock('react-native-sse', () => ({
  __esModule: true,
  default: class MockEventSource { },
}));

test('renders correctly', async () => {
  await ReactTestRenderer.act(() => {
    ReactTestRenderer.create(<App />);
  });
});
