
import { MOCK_USERS } from './mockData';
import { User, Role } from '../types';

export interface LoginCredentials {
  email: string;
  password?: string; // Hashing is simulated on the "backend"
}

export interface RegisterData {
    name: string;
    email: string;
    password?: string;
}

// In a real app, this would be a secure, HTTP-only cookie.
// Here we use sessionStorage to simulate a session.
const USER_SESSION_KEY = 'notexpress_user_session';

class AuthService {
  private users = MOCK_USERS;

  login = (credentials: LoginCredentials): Promise<User> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const user = this.users.find(u => u.email === credentials.email);
        
        // This simulates password check. In reality, you'd send the password
        // to the backend to be compared with the stored hash.
        if (user && (credentials.email === 'admin@example.com' || user.id > 0)) {
            sessionStorage.setItem(USER_SESSION_KEY, JSON.stringify(user));
            resolve(user);
        } else {
            reject(new Error('Invalid email or password'));
        }
      }, 500);
    });
  }

  logout = (): void => {
    sessionStorage.removeItem(USER_SESSION_KEY);
  }
  
  register = (data: RegisterData): Promise<User> => {
      return new Promise((resolve, reject) => {
          setTimeout(() => {
              if (this.users.some(u => u.email === data.email)) {
                  return reject(new Error('An account with this email already exists.'));
              }
              const newUser: User = {
                  id: this.users.length + 1,
                  name: data.name,
                  email: data.email,
                  role: Role.STUDENT, // All new registrations are students
                  createdAt: new Date().toISOString(),
              };
              this.users.push(newUser);
              sessionStorage.setItem(USER_SESSION_KEY, JSON.stringify(newUser));
              resolve(newUser);
          }, 500);
      });
  }

  getCurrentUser = (): User | null => {
    const userJson = sessionStorage.getItem(USER_SESSION_KEY);
    if (userJson) {
      return JSON.parse(userJson) as User;
    }
    return null;
  }
}

export const authService = new AuthService();
