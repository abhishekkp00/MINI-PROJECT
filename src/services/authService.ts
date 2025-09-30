import axios from 'axios';
import { LoginCredentials, RegisterData, AuthResponse, User } from '../types/auth';

const API_BASE_URL = process.env.REACT_APP_API_URL || (
  process.env.NODE_ENV === 'development' 
    ? 'http://localhost:3000/api' 
    : '/api'
);

// Create axios instance with default configuration
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// Request interceptor to add auth token
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle auth errors
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('auth_token');
      localStorage.removeItem('user_data');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export class AuthService {
  static async login(credentials: LoginCredentials): Promise<AuthResponse> {
    try {
      const response = await apiClient.post('/auth/login', credentials);
      
      // Store token and user data
      if (response.data.token) {
        localStorage.setItem('auth_token', response.data.token);
      }
      
      if (response.data.user) {
        localStorage.setItem('user_data', JSON.stringify(response.data.user));
      }
      
      return {
        success: true,
        message: 'Login successful',
        data: response.data,
      };
    } catch (error: any) {
      console.error('Login error:', error);
      
      const errorMessage = error.response?.data?.error || 
        error.response?.data?.message || 
        'Login failed. Please try again.';
      
      return {
        success: false,
        message: errorMessage,
      };
    }
  }

  static async register(userData: RegisterData): Promise<AuthResponse> {
    try {
      // Remove confirmPassword from the data sent to backend
      const { confirmPassword, ...registerData } = userData;
      
      const response = await apiClient.post('/auth/register', registerData);
      
      // Store token and user data
      if (response.data.token) {
        localStorage.setItem('auth_token', response.data.token);
      }
      
      if (response.data.user) {
        localStorage.setItem('user_data', JSON.stringify(response.data.user));
      }
      
      return {
        success: true,
        message: 'Registration successful',
        data: response.data,
      };
    } catch (error: any) {
      console.error('Registration error:', error);
      
      const errorMessage = error.response?.data?.error || 
        error.response?.data?.message || 
        'Registration failed. Please try again.';
      
      return {
        success: false,
        message: errorMessage,
      };
    }
  }

  static async logout(): Promise<void> {
    try {
      await apiClient.post('/auth/logout');
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      // Always clear local storage
      localStorage.removeItem('auth_token');
      localStorage.removeItem('user_data');
    }
  }

  static async getCurrentUser(): Promise<User | null> {
    try {
      const response = await apiClient.get('/auth/me');
      return response.data.user;
    } catch (error) {
      console.error('Get current user error:', error);
      return null;
    }
  }

  static async refreshToken(): Promise<boolean> {
    try {
      const response = await apiClient.post('/auth/refresh-token');
      
      if (response.data.token) {
        localStorage.setItem('auth_token', response.data.token);
        return true;
      }
      
      return false;
    } catch (error) {
      console.error('Token refresh error:', error);
      return false;
    }
  }

  static async forgotPassword(email: string): Promise<{ success: boolean; message: string }> {
    try {
      const response = await apiClient.post('/auth/forgot-password', { email });
      
      return {
        success: true,
        message: response.data.message || 'Password reset email sent successfully',
      };
    } catch (error: any) {
      console.error('Forgot password error:', error);
      
      const errorMessage = error.response?.data?.error || 
        error.response?.data?.message || 
        'Failed to send password reset email';
      
      return {
        success: false,
        message: errorMessage,
      };
    }
  }

  static async resetPassword(token: string, newPassword: string): Promise<{ success: boolean; message: string }> {
    try {
      const response = await apiClient.post('/auth/reset-password', {
        token,
        newPassword,
      });
      
      return {
        success: true,
        message: response.data.message || 'Password reset successfully',
      };
    } catch (error: any) {
      console.error('Reset password error:', error);
      
      const errorMessage = error.response?.data?.error || 
        error.response?.data?.message || 
        'Failed to reset password';
      
      return {
        success: false,
        message: errorMessage,
      };
    }
  }

  static getStoredToken(): string | null {
    return localStorage.getItem('auth_token');
  }

  static getStoredUser(): User | null {
    try {
      const userData = localStorage.getItem('user_data');
      return userData ? JSON.parse(userData) : null;
    } catch (error) {
      console.error('Error parsing stored user data:', error);
      return null;
    }
  }

  static isAuthenticated(): boolean {
    const token = this.getStoredToken();
    const user = this.getStoredUser();
    return !!(token && user);
  }
}

export default AuthService;