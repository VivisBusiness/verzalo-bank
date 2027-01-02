import { Component, inject, OnInit, signal } from '@angular/core';
import { FormField, form, required } from '@angular/forms/signals';
import { AuthStore } from '../../../core/auth/auth.store';
import { BeneficiariesStore } from '../data-access/beneficiaries.store';
import { BeneficiaryModel } from '../models/beneficiary.model';

interface BeneficiaryFormModel {
  name: string;
  bankName: string;
  accountAlias: string;
}

@Component({
  imports: [FormField],
  template: `
    <section class="page" aria-labelledby="beneficiaries-title">
      <header>
        <h1 id="beneficiaries-title">Beneficiarios</h1>
        <p>Administra las personas y cuentas de destino guardadas.</p>
      </header>

      <section class="panel" aria-labelledby="beneficiary-form-title">
        <h2 id="beneficiary-form-title">{{ editingId() ? 'Editar beneficiario' : 'Agregar beneficiario' }}</h2>
        <form (submit)="save($event)">
          <label>
            Nombre
            <input autocomplete="name" [formField]="beneficiaryForm.name" />
          </label>
          <label>
            Banco
            <input autocomplete="organization" [formField]="beneficiaryForm.bankName" />
          </label>
          <label>
            Alias o número de cuenta
            <input autocomplete="off" [formField]="beneficiaryForm.accountAlias" />
          </label>
          <div class="actions">
            <button type="submit" [disabled]="!canWrite() || store.busy()">
              {{ store.busy() ? 'Guardando…' : editingId() ? 'Guardar cambios' : 'Agregar' }}
            </button>
            @if (editingId()) {
              <button type="button" class="secondary" (click)="cancelEdit()">Cancelar</button>
            }
          </div>
        </form>
        @if (!canWrite()) {
          <p class="notice" role="note">Regístrese para probar esta función</p>
        }
        @if (store.mutationError()) {
          <p class="error" role="alert">{{ store.mutationError() }}</p>
        }
      </section>

      <section class="panel" aria-labelledby="beneficiaries-list-title">
        <h2 id="beneficiaries-list-title">Beneficiarios guardados</h2>
        @let state = store.state();
        @switch (state.status) {
          @case ('loading') {
            <p role="status">Cargando beneficiarios…</p>
          }
          @case ('error') {
            <p class="error" role="alert">{{ state.message }}</p>
            <button class="secondary" type="button" (click)="store.load()">Reintentar</button>
          }
          @case ('empty') {
            <p class="empty">Todavía no tienes beneficiarios guardados.</p>
          }
          @case ('success') {
            <ul>
              @for (beneficiary of state.beneficiaries; track beneficiary.id) {
                <li>
                  <span class="avatar" aria-hidden="true">{{ beneficiary.initials }}</span>
                  <span class="copy">
                    <strong>{{ beneficiary.name }}</strong>
                    <small>{{ beneficiary.bankName }} · {{ beneficiary.accountAlias }}</small>
                  </span>
                  <button
                    type="button"
                    class="secondary"
                    [disabled]="!canWrite() || store.busy()"
                    (click)="edit(beneficiary)"
                  >
                    Editar
                  </button>
                  <button
                    type="button"
                    class="danger"
                    [disabled]="!canWrite() || store.busy()"
                    [attr.aria-label]="'Eliminar a ' + beneficiary.name"
                    (click)="remove(beneficiary.id)"
                  >
                    Eliminar
                  </button>
                </li>
              }
            </ul>
          }
        }
      </section>
    </section>
  `,
  styles: `
    .page {
      display: grid;
      gap: 18px;
      max-width: 900px;
      margin: 0 auto;
    }

    h1,
    h2,
    p {
      margin-top: 0;
    }

    h1 {
      margin-bottom: 6px;
      color: var(--vb-navy-950);
      font-size: 24px;
    }

    header p,
    .empty {
      margin-bottom: 0;
      color: var(--vb-text-muted);
    }

    .panel {
      border: 1px solid var(--vb-border);
      border-radius: var(--vb-radius-md);
      padding: 18px;
      background: var(--vb-surface);
      box-shadow: var(--vb-shadow-card);
    }

    h2 {
      margin-bottom: 16px;
      font-size: 17px;
    }

    form {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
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

    .actions {
      grid-column: 1 / -1;
      display: flex;
      gap: 8px;
    }

    button {
      min-height: 40px;
      border: 0;
      border-radius: 8px;
      padding: 0 12px;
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
      color: var(--vb-danger);
      background: #fff1f1;
    }

    .notice,
    .error {
      margin: 14px 0 0;
      font-size: 14px;
    }

    .notice {
      color: var(--vb-text-muted);
    }

    .error {
      color: var(--vb-danger);
    }

    ul {
      display: grid;
      gap: 10px;
      margin: 0;
      padding: 0;
      list-style: none;
    }

    li {
      display: grid;
      grid-template-columns: 42px minmax(0, 1fr) auto auto;
      align-items: center;
      gap: 10px;
      border-top: 1px solid var(--vb-border);
      padding-top: 10px;
    }

    .avatar {
      width: 40px;
      height: 40px;
      display: grid;
      place-items: center;
      border-radius: 50%;
      color: var(--vb-blue-600);
      background: var(--vb-blue-100);
      font-weight: 800;
    }

    .copy {
      display: grid;
      gap: 4px;
      min-width: 0;
    }

    .copy small {
      overflow-wrap: anywhere;
      color: var(--vb-text-muted);
    }

    @media (max-width: 720px) {
      form {
        grid-template-columns: minmax(0, 1fr);
      }

      li {
        grid-template-columns: 42px minmax(0, 1fr);
      }

      li button {
        grid-row: 2;
      }
    }
  `,
})
export class BeneficiariesPage implements OnInit {
  protected readonly store = inject(BeneficiariesStore);
  private readonly auth = inject(AuthStore);
  protected readonly canWrite = () => this.auth.user()?.canWrite === true;
  protected readonly editingId = signal<string | null>(null);
  private readonly formModel = signal<BeneficiaryFormModel>({
    name: '',
    bankName: '',
    accountAlias: '',
  });
  protected readonly beneficiaryForm = form(this.formModel, (schema) => {
    required(schema.name, { message: 'Ingresa el nombre.' });
    required(schema.bankName, { message: 'Ingresa el banco.' });
    required(schema.accountAlias, { message: 'Ingresa el alias de cuenta.' });
  });

  ngOnInit(): void {
    void this.store.load();
  }

  protected async save(event: SubmitEvent): Promise<void> {
    event.preventDefault();
    if (!this.canWrite()) {
      this.store.mutationError.set('Regístrese para probar esta función');
      return;
    }
    if (!this.beneficiaryForm().valid()) {
      this.store.mutationError.set('Completa todos los campos.');
      return;
    }
    const saved = await this.store.save(this.editingId(), this.formModel());
    if (saved) this.cancelEdit();
  }

  protected edit(beneficiary: BeneficiaryModel): void {
    if (!this.canWrite()) return;
    this.editingId.set(beneficiary.id);
    this.formModel.set({
      name: beneficiary.name,
      bankName: beneficiary.bankName,
      accountAlias: beneficiary.accountAlias,
    });
  }

  protected cancelEdit(): void {
    this.editingId.set(null);
    this.formModel.set({ name: '', bankName: '', accountAlias: '' });
    this.store.mutationError.set('');
  }

  protected async remove(id: string): Promise<void> {
    if (this.canWrite()) await this.store.delete(id);
  }
}
