export type AuthRole = 'CUSTOMER' | 'DEMO' | 'ADMIN';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: AuthRole;
  canWrite: boolean;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegistrationData extends LoginCredentials {
  name: string;
}
