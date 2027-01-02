import { Component, inject, OnInit, signal } from '@angular/core';
import { FormField, form, minLength, required } from '@angular/forms/signals';
import { Router } from '@angular/router';
import { AuthStore } from '../../../core/auth/auth.store';
import { ProfileStore } from '../data-access/profile.store';

interface NameFormModel {
  name: string;
}

interface PasswordFormModel {
  currentPassword: string;
  newPassword: string;
}

@Component({
  imports: [FormField],
  template: `
    <section class="page" aria-labelledby="profile-title">
      <header>
        <h1 id="profile-title">Mi perfil</h1>
        <p>Consulta y actualiza la información de tu cuenta.</p>
      </header>

      @let state = store.state();
      @switch (state.status) {
        @case ('loading') {
          <p role="status">Cargando perfil…</p>
        }
        @case ('error') {
          <p class="error" role="alert">{{ state.message }}</p>
          <button type="button" class="secondary" (click)="loadProfile()">Reintentar</button>
        }
        @case ('success') {
          <section class="panel">
            <h2>Datos personales</h2>
            <p class="email">{{ state.profile.email }}</p>
            <form (submit)="saveName($event)">
              <label>
                Nombre
                <input autocomplete="name" [formField]="nameForm.name" />
              </label>
              <button type="submit" [disabled]="!canWrite() || store.busy()">Guardar nombre</button>
            </form>
          </section>

          <section class="panel">
            <h2>Seguridad de la cuenta</h2>
            <form (submit)="changePassword($event)">
              <label>
                Contraseña actual
                <input
                  type="password"
                  autocomplete="current-password"
                  [formField]="passwordForm.currentPassword"
                />
              </label>
              <label>
                Nueva contraseña
                <input
                  type="password"
                  autocomplete="new-password"
                  [formField]="passwordForm.newPassword"
                />
              </label>
              <button type="submit" [disabled]="!canWrite() || store.busy()">
                Cambiar contraseña
              </button>
            </form>
          </section>
        }
      }

      @if (!canWrite()) {
        <p class="notice" role="note">Regístrese para probar esta función</p>
      }
      @if (store.mutationError()) {
        <p class="error" role="alert">{{ store.mutationError() }}</p>
      }
      @if (successMessage()) {
        <p class="success" role="status">{{ successMessage() }}</p>
      }

      @if (canWrite()) {
        <section class="delete-panel">
          <h2>Eliminar cuenta</h2>
          @if (!confirmDelete()) {
            <button type="button" class="danger" (click)="confirmDelete.set(true)">
              Eliminar mi cuenta
            </button>
          } @else {
            <p>Esta acción elimina tu perfil y cierra tu sesión. No se puede deshacer.</p>
            <div class="actions">
              <button
                type="button"
                class="danger"
                [disabled]="store.busy()"
                (click)="deleteAccount()"
              >
                Confirmar eliminación
              </button>
              <button type="button" class="secondary" (click)="confirmDelete.set(false)">
                Cancelar
              </button>
            </div>
          }
        </section>
      }
    </section>
  `,
  styles: `
    .page {
      display: grid;
      gap: 16px;
      max-width: 760px;
      margin: 0 auto;
    }

    h1 {
      margin: 0 0 6px;
      color: var(--vb-navy-950);
      font-size: 24px;
    }

    h2 {
      margin: 0 0 14px;
      font-size: 17px;
    }

    header p,
    .email {
      margin: 0;
      color: var(--vb-text-muted);
    }

    .panel,
    .delete-panel {
      border: 1px solid var(--vb-border);
      border-radius: var(--vb-radius-md);
      padding: 18px;
      background: var(--vb-surface);
      box-shadow: var(--vb-shadow-card);
    }

    .email {
      margin-bottom: 14px;
    }

    form {
      display: grid;
      gap: 12px;
    }

    label {
      display: grid;
      gap: 6px;
      font-size: 13px;
      font-weight: 700;
    }

    input {
      min-height: 42px;
      border: 1px solid var(--vb-border);
      border-radius: 8px;
      padding: 0 10px;
    }

    button {
      min-height: 42px;
      justify-self: start;
      border: 0;
      border-radius: 8px;
      padding: 0 13px;
      color: #fff;
      background: var(--vb-blue-600);
      font-weight: 700;
      cursor: pointer;
    }

    button:disabled {
      opacity: 0.55;
      cursor: not-allowed;
    }

    button.secondary {
      border: 1px solid var(--vb-border);
      color: var(--vb-navy-800);
      background: #fff;
    }

    button.danger {
      background: var(--vb-danger);
    }

    .actions {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }

    .delete-panel {
      border-color: #f2c7ca;
    }

    .delete-panel p,
    .notice,
    .error,
    .success {
      margin: 0;
    }

    .notice {
      color: var(--vb-text-muted);
    }

    .error {
      color: var(--vb-danger);
    }

    .success {
      color: var(--vb-success);
    }
  `,
})
export class ProfilePage implements OnInit {
  protected readonly store = inject(ProfileStore);
  private readonly auth = inject(AuthStore);
  private readonly router = inject(Router);
  protected readonly canWrite = () => this.auth.user()?.canWrite === true;
  protected readonly confirmDelete = signal(false);
  protected readonly successMessage = signal('');
  private readonly nameModel = signal<NameFormModel>({ name: '' });
  protected readonly nameForm = form(this.nameModel, (schema) => {
    required(schema.name, { message: 'Ingresa tu nombre.' });
  });
  private readonly passwordModel = signal<PasswordFormModel>({
    currentPassword: '',
    newPassword: '',
  });
  protected readonly passwordForm = form(this.passwordModel, (schema) => {
    required(schema.currentPassword, { message: 'Ingresa tu contraseña actual.' });
    required(schema.newPassword, { message: 'Ingresa una nueva contraseña.' });
    minLength(schema.newPassword, 8, { message: 'Usa al menos 8 caracteres.' });
  });

  ngOnInit(): void {
    void this.loadProfile();
  }

  protected async loadProfile(): Promise<void> {
    await this.store.load();
    const state = this.store.state();
    if (state.status === 'success') this.nameModel.set({ name: state.profile.name });
  }

  protected async saveName(event: SubmitEvent): Promise<void> {
    event.preventDefault();
    if (!this.canWrite()) return;
    if (!this.nameForm().valid()) {
      this.store.mutationError.set('Ingresa un nombre válido.');
      return;
    }
    const updated = await this.store.update(this.nameModel());
    if (updated) {
      this.auth.updateUser(updated);
      this.successMessage.set('Tu nombre se actualizó.');
    }
  }

  protected async changePassword(event: SubmitEvent): Promise<void> {
    event.preventDefault();
    if (!this.canWrite()) return;
    if (!this.passwordForm().valid()) {
      this.store.mutationError.set('Ingresa la contraseña actual y una nueva de al menos 8 caracteres.');
      return;
    }
    const changed = await this.store.changePassword(this.passwordModel());
    if (changed) {
      this.passwordModel.set({ currentPassword: '', newPassword: '' });
      this.successMessage.set('Tu contraseña se actualizó.');
    }
  }

  protected async deleteAccount(): Promise<void> {
    if (!this.canWrite()) return;
    if (await this.store.deleteAccount()) {
      this.auth.clearUser();
      await this.router.navigateByUrl('/login');
    }
  }
}
