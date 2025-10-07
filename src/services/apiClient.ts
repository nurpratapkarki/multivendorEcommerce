/**
 * API Client Configuration
 * Centralized configuration for API requests
 */

export interface ApiConfig {
  baseURL: string;
  timeout: number;
  headers?: Record<string, string>;
}

const defaultConfig: ApiConfig = {
  baseURL: '/api', // Change this when connecting to real backend
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
};

export class ApiClient {
  private config: ApiConfig;
  private useMockData: boolean = true; // Toggle this to switch between mock and real API

  constructor(config: Partial<ApiConfig> = {}) {
    this.config = { ...defaultConfig, ...config };
  }

  /**
   * Enable or disable mock data
   */
  setMockMode(useMock: boolean) {
    this.useMockData = useMock;
  }

  isMockMode(): boolean {
    return this.useMockData;
  }

  /**
   * Get auth token for requests
   */
  private getAuthToken(): string | null {
    return localStorage.getItem('auth_access_token');
  }

  /**
   * Generic request handler with auth token injection
   */
  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.config.baseURL}${endpoint}`;
    
    // Inject auth token if available
    const token = this.getAuthToken();
    const authHeaders = token ? { Authorization: `Bearer ${token}` } : {};
    
    const config: RequestInit = {
      ...options,
      headers: {
        ...this.config.headers,
        ...authHeaders,
        ...options.headers,
      },
    };

    try {
      const response = await fetch(url, config);

      if (!response.ok) {
        // Handle 401 Unauthorized - token might be expired
        if (response.status === 401) {
          // Token refresh logic should be handled by authService
          throw new Error('Unauthorized - token expired');
        }
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data as T;
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  /**
   * GET request
   */
  async get<T>(endpoint: string, params?: Record<string, any>): Promise<T> {
    const queryString = params 
      ? '?' + new URLSearchParams(params).toString() 
      : '';
    
    return this.request<T>(`${endpoint}${queryString}`, {
      method: 'GET',
    });
  }

  /**
   * POST request
   */
  async post<T>(endpoint: string, data?: any): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  /**
   * PUT request
   */
  async put<T>(endpoint: string, data?: any): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  /**
   * PATCH request
   */
  async patch<T>(endpoint: string, data?: any): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'PATCH',
      body: JSON.stringify(data),
    });
  }

  /**
   * DELETE request
   */
  async delete<T>(endpoint: string): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'DELETE',
    });
  }
}

// Export singleton instance
export const apiClient = new ApiClient();
