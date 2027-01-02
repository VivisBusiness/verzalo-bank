import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { AuthUser, LoginCredentials, RegistrationData } from './auth.models';
import { mapAuthUserDto } from './auth.mapper';
import { AuthUserDto } from './auth.dto';

@Injectable({ providedIn: 'root' })
export class AuthApi {
  private readonly http = inject(HttpClient);

  getCsrfToken(): Promise<void> {
    return firstValueFrom(this.http.get<{ token: string }>('/api/auth/csrf')).then(() => undefined);
  }

  async getSession(): Promise<AuthUser> {
    return mapAuthUserDto(
      await firstValueFrom(this.http.get<AuthUserDto>('/api/auth/session')),
    );
  }

  async login(credentials: LoginCredentials): Promise<AuthUser> {
    await this.getCsrfToken();
    return mapAuthUserDto(
      await firstValueFrom(this.http.post<AuthUserDto>('/api/auth/login', credentials)),
    );
  }

  async register(data: RegistrationData): Promise<AuthUser> {
    await this.getCsrfToken();
    return mapAuthUserDto(
      await firstValueFrom(this.http.post<AuthUserDto>('/api/auth/register', data)),
    );
  }

  async loginAsDemo(): Promise<AuthUser> {
    await this.getCsrfToken();
    return mapAuthUserDto(
      await firstValueFrom(this.http.post<AuthUserDto>('/api/auth/demo', {})),
    );
  }

  async logout(): Promise<void> {
    await this.getCsrfToken();
    await firstValueFrom(this.http.post<void>('/api/auth/logout', {}));
  }
}
