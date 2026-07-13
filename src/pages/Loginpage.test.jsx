import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { MemoryRouter } from 'react-router-dom'; // 1. Import MemoryRouter
import LoginPage from './Loginpage.jsx';

// Mocking Supabase agar Jest mengabaikan file internal `@supabase/supabase-js`
jest.mock('@supabase/supabase-js', () => ({
  createClient: () => ({
    auth: {
      signInWithPassword: jest.fn(() => Promise.resolve({ data: {}, error: null })),
      signUp: jest.fn(() => Promise.resolve({ data: {}, error: null })),
    },
    from: jest.fn(() => ({
      select: jest.fn(() => ({
        eq: jest.fn(() => Promise.resolve({ data: [], error: null })),
      })),
    })),
  }),
}));

test('Gagal login jika email dan password kosong', () => {
  render(
    <MemoryRouter 
      future={{ 
        v7_startTransition: true, 
        v7_relativeSplatPath: true 
      }}
    >
      <LoginPage />
    </MemoryRouter>
  );
  
  const submitButton = screen.getByRole('button', { name: /sign in/i });
  fireEvent.click(submitButton);
  
  const emailInput = screen.getByPlaceholderText('Email');
  expect(emailInput.checkValidity()).toBe(false); 
});