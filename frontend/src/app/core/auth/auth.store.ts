import { HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { AuthApi } from './auth.api';
import { AuthUser, LoginCredentials, RegistrationData } from './auth.models';

export type AuthInitializationState = 'loading' | 'ready' | 'error';

@Injectable({ providedIn: 'root' })
export class AuthStore {
  private readonly api = inject(AuthApi);
  private initialized = false;
  private initialization: Promise<void> | null = null;
  readonly user = signal<AuthUser | null>(null);
  readonly initializationState = signal<AuthInitializationState>('loading');
  readonly initializationError = signal('');

  initialize(): Promise<void> {
    if (this.initialized) return Promise.resolve();
    if (this.initialization) return this.initialization;

    this.initialization = this.loadSession();
    return this.initialization;
  }

  async login(credentials: LoginCredentials): Promise<void> {
    this.user.set(await this.api.login(credentials));
    this.setReady();
  }

  async register(data: RegistrationData): Promise<void> {
    this.user.set(await this.api.register(data));
    this.setReady();
  }

  async loginAsDemo(): Promise<void> {
    this.user.set(await this.api.loginAsDemo());
    this.setReady();
  }

  updateUser(user: AuthUser): void {
    this.user.set(user);
  }

  async logout(): Promise<void> {
    await this.api.logout();
    this.clearUser();
  }

  clearUser(): void {
    this.user.set(null);
    this.setReady();
  }

  private async loadSession(): Promise<void> {
    try {
      await this.api.getCsrfToken();
      this.user.set(await this.api.getSession());
      this.setReady();
    } catch (error: unknown) {
      if (error instanceof HttpErrorResponse && error.status === 401) {
        this.user.set(null);
        this.setReady();
      } else {
        this.initializationError.set('No pudimos conectar con Verzalo Bank. Intenta nuevamente.');
        this.initializationState.set('error');
        this.initialized = true;
      }
    } finally {
      this.initialization = null;
    }
  }

  private setReady(): void {
    this.initialized = true;
    this.initializationState.set('ready');
    this.initializationError.set('');
  }
}
