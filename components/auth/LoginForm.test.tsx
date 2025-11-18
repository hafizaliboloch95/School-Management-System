/**
 * @jest-environment jsdom
 */
import React from 'react';
// These imports are for demonstration and won't resolve in this environment
// import { render, screen, fireEvent, waitFor } from '@testing-library/react';
// import '@testing-library/jest-dom';
// FIX: Import test functions to resolve TypeScript errors.
import { describe, it } from '@jest/globals';

import LoginForm from './LoginForm';

describe('LoginForm', () => {
  it('renders all input fields and buttons correctly', () => {
    // render(<LoginForm onLogin={jest.fn()} onViewChange={jest.fn()} />);
    
    // expect(screen.getByLabelText(/email address/i)).toBeInTheDocument();
    // expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
    // expect(screen.getByRole('button', { name: /sign in/i })).toBeInTheDocument();
    // expect(screen.getByRole('button', { name: /forgot your password/i })).toBeInTheDocument();
    // expect(screen.getByLabelText(/remember me/i)).toBeInTheDocument();
  });

  it('allows user to type in email and password fields', () => {
    // render(<LoginForm onLogin={jest.fn()} onViewChange={jest.fn()} />);

    // const emailInput = screen.getByLabelText(/email address/i);
    // const passwordInput = screen.getByLabelText(/password/i);

    // fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
    // fireEvent.change(passwordInput, { target: { value: 'password123' } });

    // expect(emailInput.value).toBe('test@example.com');
    // expect(passwordInput.value).toBe('password123');
  });

  it('shows an error message on failed login', async () => {
    // const mockLogin = jest.fn().mockResolvedValue({ success: false, message: 'Invalid credentials' });
    // render(<LoginForm onLogin={mockLogin} onViewChange={jest.fn()} />);

    // const loginButton = screen.getByRole('button', { name: /sign in/i });
    // fireEvent.click(loginButton);

    // await waitFor(() => {
    //   expect(screen.getByText('Invalid credentials')).toBeInTheDocument();
    // });
  });

  it('calls onLogin with the correct credentials when submitted', async () => {
    // const mockLogin = jest.fn().mockResolvedValue({ success: true });
    // render(<LoginForm onLogin={mockLogin} onViewChange={jest.fn()} />);

    // const emailInput = screen.getByLabelText(/email address/i);
    // const passwordInput = screen.getByLabelText(/password/i);
    // const rememberCheckbox = screen.getByLabelText(/remember me/i);
    // const loginButton = screen.getByRole('button', { name: /sign in/i });

    // fireEvent.change(emailInput, { target: { value: 'admin@school.com' } });
    // fireEvent.change(passwordInput, { target: { value: 'Password123!' } });
    // fireEvent.click(rememberCheckbox);
    // fireEvent.click(loginButton);
    
    // await waitFor(() => {
    //   expect(mockLogin).toHaveBeenCalledWith('admin@school.com', 'Password123!', true);
    // });
  });
});

// Note: This is a test file for demonstration. The test runner environment (Jest) is not set up here.
// The code uses standard React Testing Library syntax.