
import { User, Role } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost/backend';

export interface LoginCredentials {
  email: string;
  password?: string;
}

export interface RegisterData {
    name: string;
    email:string;
    password?: string;
    role: Role.STUDENT | Role.TEACHER;
}

const handleResponse = async (response: Response) => {
    if (!response.ok) {
        const errorData = await response.json().catch(() => ({ message: 'An unknown error occurred' }));
        throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
    }
    return response.json();
}

class AuthService {
    login = (credentials: LoginCredentials): Promise<User> => {
        return fetch(`${API_BASE_URL}/api/login.php`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(credentials)
        }).then(handleResponse);
    }

    logout = (): Promise<void> => {
        return fetch(`${API_BASE_URL}/api/logout.php`, {
            method: 'POST',
            credentials: 'include', // Important to send session cookie
        }).then(handleResponse);
    }
  
    register = (data: RegisterData): Promise<User> => {
        return fetch(`${API_BASE_URL}/api/register.php`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        }).then(handleResponse);
    }

    checkSession = (): Promise<User> => {
        return fetch(`${API_BASE_URL}/api/session.php`, {
            credentials: 'include', // Important to send session cookie
        }).then(handleResponse);
    }
}

export const authService = new AuthService();
