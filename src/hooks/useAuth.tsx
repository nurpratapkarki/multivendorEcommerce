import { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { login as apiLogin, logout as apiLogout, getAuthToken, getStoredUser } from '@/Api/ApiService';
import type { BaseUser } from '@/types';

export type UserRole = 'customer' | 'vendor' | 'admin' | null;

export interface AuthUser {
    id: string;
    email: string;
    role: 'customer' | 'vendor' | 'admin';
    firstName?: string;
    lastName?: string;
    phone?: string;
}

interface AuthContextType {
    user: AuthUser | null;
    setUser: (user: AuthUser | null) => void;
    login: (email: string, password: string, role: UserRole) => Promise<void>;
    logout: () => Promise<void>;
    loading: boolean;
    isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<AuthUser | null>(null);
    const [loading, setLoading] = useState(true);
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    // Initialize auth state on mount
    useEffect(() => {
        const initAuth = async () => {
            try {
                const token = getAuthToken();
                if (token) {
                    const storedUser = getStoredUser();
                    if (storedUser) {
                        setUser({
                            id: storedUser.id,
                            email: storedUser.email,
                            role: storedUser.role,
                            firstName: storedUser.firstName,
                            lastName: storedUser.lastName,
                        });
                        setIsAuthenticated(true);
                    }
                }
            } catch (error) {
                console.error('Failed to initialize auth:', error);
                // Clear invalid tokens
                localStorage.removeItem('auth_token');
                localStorage.removeItem('refresh_token');
                localStorage.removeItem('user');
            } finally {
                setLoading(false);
            }
        };

        initAuth();
    }, []);

    const login = async (email: string, password: string, role: UserRole) => {
        setLoading(true);
        try {
            // Role parameter is ignored by backend (auto-detected), but kept for compatibility
            const response = await apiLogin({ email, password, role: role || 'customer' });
            const authUser: AuthUser = {
                id: response.user.id,
                email: response.user.email,
                role: response.user.role,
                firstName: response.user.firstName,
                lastName: response.user.lastName,
            };
            setUser(authUser);
            setIsAuthenticated(true);
        } catch (error) {
            console.error('Login failed:', error);
            throw error;
        } finally {
            setLoading(false);
        }
    };

    const logout = async () => {
        setLoading(true);
        try {
            await apiLogout();
            setUser(null);
            setIsAuthenticated(false);
        } catch (error) {
            console.error('Logout failed:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <AuthContext.Provider value={{ user, setUser, login, logout, loading, isAuthenticated }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error('useAuth must be used within AuthProvider');
    return ctx;
};
