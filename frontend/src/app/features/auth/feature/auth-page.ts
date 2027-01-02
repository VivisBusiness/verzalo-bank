import { Component, inject, signal } from '@angular/core';
import { FormField, email, form, minLength, required } from '@angular/forms/signals';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthStore } from '../../../core/auth/auth.store';
import { getApiErrorMessage } from '../../../shared/utils/api-error';

interface LoginFormModel {
  email: string;
  password: string;
}

interface RegistrationFormModel extends LoginFormModel {
  name: string;
}

@Component({
  imports: [FormField, RouterLink],
  template: `
    <main class="auth-page">
      <section class="auth-card" aria-labelledby="auth-title">
        <a class="brand" routerLink="/login" aria-label="Verzalo Bank, inicio">
          <span class="brand-mark" aria-hidden="true">V</span>
          <span>Verzalo Bank</span>
        </a>
        @if (isRegistration) {
          <h1 id="auth-title">Crea tu cuenta</h1>
          <p>Regístrate para probar las funciones de Verzalo Bank.</p>
          <form (submit)="register($event)">
            <label for="register-name">Nombre</label>
            <input id="register-name" autocomplete="name" [formField]="registrationForm.name" />
            <label for="register-email">Correo electrónico</label>
            <input
              id="register-email"
              type="email"
              autocomplete="email"
              [formField]="registrationForm.email"
            />
            <label for="register-password">Contraseña</label>
            <input
              id="register-password"
              type="password"
              autocomplete="new-password"
              [formField]="registrationForm.password"
            />
            <button type="submit" [disabled]="busy()">Crear cuenta</button>
          </form>
          <a class="text-link" routerLink="/login">Ya tengo una cuenta</a>
        } @else {
          <h1 id="auth-title">Bienvenido a Verzalo Bank</h1>
          <p>Inicia sesión o explora el demo de solo lectura.</p>
          <form (submit)="login($event)">
            <label for="login-email">Correo electrónico</label>
            <input
              id="login-email"
              type="email"
              autocomplete="email"
              [formField]="loginForm.email"
            />
            <label for="login-password">Contraseña</label>
            <input
              id="login-password"
              type="password"
              autocomplete="current-password"
              [formField]="loginForm.password"
            />
            <button type="submit" [disabled]="busy()">Entrar</button>
          </form>
          <button class="demo-button" type="button" [disabled]="busy()" (click)="loginAsDemo()">
            Entrar como demo
          </button>
          <a class="text-link" routerLink="/register">Crear una cuenta</a>
        }
        @if (error()) {
          <p class="error" role="alert">{{ error() }}</p>
        } @else if (auth.initializationState() === 'error') {
          <p class="error" role="alert">{{ auth.initializationError() }}</p>
        }
      </section>
    </main>
  `,
  styles: `
    :host {
      display: block;
      min-height: 100dvh;
    }

    .auth-page {
      min-height: 100dvh;
      display: grid;
      place-items: center;
      padding: 24px;
      background: linear-gradient(140deg, #eaf2ff, #f7f9fc 52%, #e8f4ff);
    }

    .auth-card {
      width: min(100%, 440px);
      border: 1px solid var(--vb-border);
      border-radius: var(--vb-radius-xl);
      padding: 36px;
      background: var(--vb-surface);
      box-shadow: var(--vb-shadow-card);
    }

    .brand {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      color: var(--vb-navy-950);
      text-decoration: none;
      font-weight: 800;
    }

    .brand-mark {
      width: 38px;
      height: 38px;
      display: grid;
      place-items: center;
      border-radius: 10px;
      color: #fff;
      background: var(--vb-blue-600);
      font-size: 24px;
    }

    h1 {
      margin: 30px 0 8px;
      color: var(--vb-navy-950);
      font-size: 25px;
    }

    p {
      margin: 0;
      color: var(--vb-text-muted);
      line-height: 1.5;
    }

    form {
      display: grid;
      gap: 10px;
      margin-top: 24px;
    }

    label {
      margin-top: 8px;
      font-size: 13px;
      font-weight: 700;
    }

    input {
      min-height: 46px;
      border: 1px solid var(--vb-border);
      border-radius: 9px;
      padding: 0 12px;
      color: var(--vb-text);
      background: #fff;
    }

    form button,
    .demo-button {
      min-height: 46px;
      border: 0;
      border-radius: 9px;
      color: #fff;
      background: var(--vb-blue-600);
      font-weight: 800;
      cursor: pointer;
    }

    form button {
      margin-top: 12px;
    }

    .demo-button {
      width: 100%;
      margin-top: 12px;
      color: var(--vb-navy-800);
      background: var(--vb-blue-100);
    }

    button:disabled {
      opacity: 0.65;
      cursor: wait;
    }

    .text-link {
      display: block;
      margin-top: 20px;
      color: var(--vb-blue-600);
      text-align: center;
      font-weight: 700;
    }

    .error {
      margin-top: 16px;
      color: var(--vb-danger);
      font-size: 14px;
    }

    @media (max-width: 480px) {
      .auth-card {
        padding: 26px 20px;
      }
    }
  `,
})
export class AuthPage {
  protected readonly auth = inject(AuthStore);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  protected readonly busy = signal(false);
  protected readonly error = signal('');
  protected readonly isRegistration = this.route.snapshot.routeConfig?.path === 'register';

  private readonly loginModel = signal<LoginFormModel>({ email: '', password: '' });
  protected readonly loginForm = form(this.loginModel, (schema) => {
    required(schema.email, { message: 'Ingresa tu correo electrónico.' });
    email(schema.email, { message: 'Ingresa un correo válido.' });
    required(schema.password, { message: 'Ingresa tu contraseña.' });
  });

  private readonly registrationModel = signal<RegistrationFormModel>({
    name: '',
    email: '',
    password: '',
  });
  protected readonly registrationForm = form(this.registrationModel, (schema) => {
    required(schema.name, { message: 'Ingresa tu nombre.' });
    required(schema.email, { message: 'Ingresa tu correo electrónico.' });
    email(schema.email, { message: 'Ingresa un correo válido.' });
    required(schema.password, { message: 'Ingresa una contraseña.' });
    minLength(schema.password, 8, { message: 'Usa al menos 8 caracteres.' });
  });

  async login(event: SubmitEvent): Promise<void> {
    event.preventDefault();
    if (this.busy()) return;
    if (!this.loginForm().valid()) {
      this.error.set('Ingresa un correo válido y tu contraseña.');
      return;
    }
    await this.perform(() => this.auth.login(this.loginModel()));
  }

  async register(event: SubmitEvent): Promise<void> {
    event.preventDefault();
    if (this.busy()) return;
    if (!this.registrationForm().valid()) {
      this.error.set('Completa los campos con datos válidos.');
      return;
    }
    await this.perform(() => this.auth.register(this.registrationModel()));
  }

  async loginAsDemo(): Promise<void> {
    if (!this.busy()) await this.perform(() => this.auth.loginAsDemo());
  }

  private async perform(action: () => Promise<void>): Promise<void> {
    this.error.set('');
    this.busy.set(true);
    try {
      await action();
      const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl');
      await this.router.navigateByUrl(returnUrl?.startsWith('/') ? returnUrl : '/dashboard');
    } catch (error: unknown) {
      this.error.set(
        getApiErrorMessage(
          error,
          'No se pudo completar el acceso. Verifica los datos e inténtalo nuevamente.',
        ),
      );
    } finally {
      this.busy.set(false);
    }
  }
}
