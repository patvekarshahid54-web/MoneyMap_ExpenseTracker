/**
 * Authentication Service
 * 
 * Manages user sign-in, sign-up, and session lifecycle.
 * Currently simulates authentication locally using mock responses.
 * 
 * TO BE CONFIRMED BY BACKEND DEVELOPER:
 * - POST /api/auth/login
 * - POST /api/auth/register
 * - POST /api/auth/logout
 * - JWT or Cookie session tokens
 */

import { mockUser } from '../data/mockUser';

/**
 * Signs in a user with email and password.
 * 
 * @param {object} credentials - { email, password }
 * @returns {Promise<{ token: string, user: typeof mockUser }>}
 */
export const login = async (credentials) => {
  // Simulating successful login with mock response
  return Promise.resolve({
    token: 'mock-jwt-token',
    user: {
      ...mockUser,
      email: credentials.email || mockUser.email,
    },
  });
};

/**
 * Registers a new user account.
 * 
 * @param {object} userData - { fullName, email, password }
 * @returns {Promise<{ token: string, user: typeof mockUser }>}
 */
export const register = async (userData) => {
  // Simulating successful registration with mock response
  return Promise.resolve({
    token: 'mock-jwt-token',
    user: {
      id: `usr-${Date.now()}`,
      name: userData.fullName ? userData.fullName.split(' ')[0] : 'User',
      fullName: userData.fullName || 'New User',
      avatar: userData.fullName
        ? userData.fullName.split(' ').map(n => n[0]).join('').toUpperCase()
        : 'NU',
      email: userData.email,
    },
  });
};

/**
 * Logs out the current user session.
 * 
 * @returns {Promise<boolean>}
 */
export const logout = async () => {
  // TO BE CONFIRMED BY BACKEND DEVELOPER: Revoke refresh/session tokens on server
  try {
    localStorage.removeItem('moneymap_auth_token');
    sessionStorage.removeItem('moneymap_auth_token');
  } catch (err) {
    console.warn('Error clearing session token on logout:', err);
  }
  return Promise.resolve(true);
};

export default {
  login,
  register,
  logout,
};
