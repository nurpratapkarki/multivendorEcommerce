/**
 * Authentication Service
 * Handles all authentication-related API calls
 * Currently using mock data - easily replaceable with Django backend
 */

import { apiClient } from './apiClient';

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresIn: number; // seconds
}

export interface AuthUser {
  id: string;
  email: string;
  role: 'customer' | 'vendor' | 'admin';
  firstName?: string;
  lastName?: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
  role: 'customer' | 'vendor' | 'admin';
}

export interface SignupCredentials extends LoginCredentials {
  firstName?: string;
  lastName?: string;
}

export interface AuthResponse {
  user: AuthUser;
  tokens: AuthTokens;
}

// Token storage keys
const TOKEN_KEY = 'auth_access_token';
const REFRESH_TOKEN_KEY = 'auth_refresh_token';
const USER_KEY = 'auth_user';

class AuthService {
  /**
   * Login user
   * TODO: Replace with actual Django endpoint: POST /api/auth/login/
   */
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    if (apiClient.isMockMode()) {
      // Mock implementation
      return this.mockLogin(credentials);
    }

    try {
      const response = await apiClient.post<AuthResponse>('/auth/login/', credentials);
      this.saveTokens(response.tokens);
      this.saveUser(response.user);
      return response;
    } catch (error) {
      console.error('Login failed:', error);
      throw new Error('Invalid credentials');
    }
  }

  /**
   * Signup new user
   * TODO: Replace with actual Django endpoint: POST /api/auth/signup/
   */
  async signup(credentials: SignupCredentials): Promise<AuthResponse> {
    if (apiClient.isMockMode()) {
      // Mock implementation
      return this.mockSignup(credentials);
    }

    try {
      const response = await apiClient.post<AuthResponse>('/auth/signup/', credentials);
      this.saveTokens(response.tokens);
      this.saveUser(response.user);
      return response;
    } catch (error) {
      console.error('Signup failed:', error);
      throw new Error('Signup failed');
    }
  }

  /**
   * Logout user
   * TODO: Replace with actual Django endpoint: POST /api/auth/logout/
   */
  async logout(): Promise<void> {
    if (!apiClient.isMockMode()) {
      try {
        const refreshToken = this.getRefreshToken();
        await apiClient.post('/auth/logout/', { refreshToken });
      } catch (error) {
        console.error('Logout API call failed:', error);
      }
    }

    this.clearTokens();
  }

  /**
   * Refresh access token
   * TODO: Replace with actual Django endpoint: POST /api/auth/refresh/
   */
  async refreshToken(): Promise<AuthTokens> {
    const refreshToken = this.getRefreshToken();
    
    if (!refreshToken) {
      throw new Error('No refresh token available');
    }

    if (apiClient.isMockMode()) {
      // Mock implementation
      return this.mockRefreshToken(refreshToken);
    }

    try {
      const response = await apiClient.post<{ tokens: AuthTokens }>('/auth/refresh/', {
        refreshToken,
      });
      this.saveTokens(response.tokens);
      return response.tokens;
    } catch (error) {
      console.error('Token refresh failed:', error);
      this.clearTokens();
      throw new Error('Session expired');
    }
  }

  /**
   * Get current user
   * TODO: Replace with actual Django endpoint: GET /api/auth/me/
   */
  async getCurrentUser(): Promise<AuthUser | null> {
    const token = this.getAccessToken();
    
    if (!token) {
      return null;
    }

    if (apiClient.isMockMode()) {
      // Return stored user from localStorage
      return this.getStoredUser();
    }

    try {
      const response = await apiClient.get<{ user: AuthUser }>('/auth/me/');
      this.saveUser(response.user);
      return response.user;
    } catch (error) {
      console.error('Get current user failed:', error);
      this.clearTokens();
      return null;
    }
  }

  /**
   * Check if user is authenticated
   */
  isAuthenticated(): boolean {
    return !!this.getAccessToken();
  }

  /**
   * Token management
   */
  getAccessToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  getRefreshToken(): string | null {
    return localStorage.getItem(REFRESH_TOKEN_KEY);
  }

  saveTokens(tokens: AuthTokens): void {
    localStorage.setItem(TOKEN_KEY, tokens.accessToken);
    localStorage.setItem(REFRESH_TOKEN_KEY, tokens.refreshToken);
  }

  clearTokens(): void {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(REFRESH_TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  }

  saveUser(user: AuthUser): void {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  }

  getStoredUser(): AuthUser | null {
    const userStr = localStorage.getItem(USER_KEY);
    return userStr ? JSON.parse(userStr) : null;
  }

  // ==================== MOCK IMPLEMENTATIONS ====================
  // These will be removed when connecting to Django backend

  private mockUsers = [
    { id: '1', email: 'customer@example.com', password: 'customer123', role: 'customer', firstName: 'John', lastName: 'Doe' },
    { id: '2', email: 'vendor@example.com', password: 'vendor123', role: 'vendor', firstName: 'Jane', lastName: 'Smith' },
    { id: '3', email: 'admin@example.com', password: 'admin123', role: 'admin', firstName: 'Admin', lastName: 'User' },
  ] as const;

  private async mockLogin(credentials: LoginCredentials): Promise<AuthResponse> {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    const user = this.mockUsers.find(
      (u) => u.email === credentials.email && u.password === credentials.password && u.role === credentials.role
    );

    if (!user) {
      throw new Error('Invalid credentials');
    }

    const authUser: AuthUser = {
      id: user.id,
      email: user.email,
      role: user.role as 'customer' | 'vendor' | 'admin',
      firstName: user.firstName,
      lastName: user.lastName,
    };

    const tokens: AuthTokens = {
      accessToken: `mock_access_token_${user.id}_${Date.now()}`,
      refreshToken: `mock_refresh_token_${user.id}_${Date.now()}`,
      expiresIn: 3600, // 1 hour
    };

    return { user: authUser, tokens };
  }

  private async mockSignup(credentials: SignupCredentials): Promise<AuthResponse> {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Check if user already exists
    const exists = this.mockUsers.find((u) => u.email === credentials.email);
    if (exists) {
      throw new Error('User already exists');
    }

    const authUser: AuthUser = {
      id: `mock_${Date.now()}`,
      email: credentials.email,
      role: credentials.role,
      firstName: credentials.firstName,
      lastName: credentials.lastName,
    };

    const tokens: AuthTokens = {
      accessToken: `mock_access_token_${authUser.id}_${Date.now()}`,
      refreshToken: `mock_refresh_token_${authUser.id}_${Date.now()}`,
      expiresIn: 3600,
    };

    return { user: authUser, tokens };
  }

  private async mockRefreshToken(refreshToken: string): Promise<AuthTokens> {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    // Extract user ID from mock refresh token
    const userId = refreshToken.split('_')[3];

    return {
      accessToken: `mock_access_token_${userId}_${Date.now()}`,
      refreshToken: `mock_refresh_token_${userId}_${Date.now()}`,
      expiresIn: 3600,
    };
  }
}

export const authService = new AuthService();
