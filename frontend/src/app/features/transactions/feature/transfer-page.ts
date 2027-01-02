import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { FormField, form, required } from '@angular/forms/signals';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AuthStore } from '../../../core/auth/auth.store';
import { AccountsStore } from '../../accounts/data-access/accounts.store';
import { BeneficiariesStore } from '../../beneficiaries/data-access/beneficiaries.store';
import { FinancialOperationsStore } from '../data-access/financial-operations.store';
import { formatMoney } from '../../../shared/utils/money';
import { formatDateTime } from '../../../shared/utils/dates';

interface TransferFormModel {
  accountId: string;
  beneficiaryId: string;
  amount: string;
}

@Component({
  imports: [FormField, RouterLink],
  template: `
    <section class="page" aria-labelledby="transfer-title">
      <header>
        <h1 id="transfer-title">Transferencias</h1>
        <p>Envía una transferencia simulada a uno de tus beneficiarios.</p>
      </header>
      @if (loadingError()) {
        <p class="error" role="alert">{{ loadingError() }}</p>
        <button type="button" class="secondary" (click)="loadData()">Reintentar</button>
      } @else if (dataReady()) {
        <section class="panel">
          <form (submit)="submit($event)">
            <label>
              Cuenta de origen
              <select [formField]="transferForm.accountId">
                <option value="">Selecciona una cuenta</option>
                @for (account of accounts.state().accounts; track account.id) {
                  <option [value]="account.id">
                    {{ account.name }} · {{ account.maskedNumber }}
                  </option>
                }
              </select>
            </label>
            <label>
              Beneficiario
              <select [formField]="transferForm.beneficiaryId">
                <option value="">Selecciona un beneficiario</option>
                @for (beneficiary of beneficiaries.state().beneficiaries; track beneficiary.id) {
                  <option [value]="beneficiary.id">
                    {{ beneficiary.name }} · {{ beneficiary.bankName }}
                  </option>
                }
              </select>
            </label>
            @if (beneficiaries.state().status === 'empty') {
              <a routerLink="/beneficiaries">Agrega un beneficiario antes de transferir.</a>
            }
            <label>
              Importe (USD)
              <input
                type="text"
                inputmode="decimal"
                placeholder="0.00"
                autocomplete="off"
                [formField]="transferForm.amount"
              />
            </label>
            <button type="submit" [disabled]="!canWrite() || operations.busy()">
              {{ operations.busy() ? 'Procesando…' : 'Enviar transferencia' }}
            </button>
          </form>
          @if (!canWrite()) {
            <p class="notice" role="note">Regístrese para probar esta función</p>
          }
          @if (operations.error()) {
            <p class="error" role="alert">{{ operations.error() }}</p>
          }
          @if (operations.result(); as result) {
            <p class="success" role="status">
              {{ result.description }} — {{ formatMoney(result.amount) }} ·
              {{ formatDateTime(result.occurredAt) }}
            </p>
          }
        </section>
      } @else {
        <p role="status">Cargando cuentas y beneficiarios…</p>
      }
    </section>
  `,
  styles: `
    .page {
      display: grid;
      gap: 18px;
      max-width: 760px;
      margin: 0 auto;
    }

    h1 {
      margin: 0 0 6px;
      color: var(--vb-navy-950);
      font-size: 24px;
    }

    header p {
      margin: 0;
      color: var(--vb-text-muted);
    }

    .panel {
      border: 1px solid var(--vb-border);
      border-radius: var(--vb-radius-md);
      padding: 20px;
      background: var(--vb-surface);
      box-shadow: var(--vb-shadow-card);
    }

    form {
      display: grid;
      gap: 14px;
    }

    label {
      display: grid;
      gap: 6px;
      font-size: 13px;
      font-weight: 700;
    }

    input,
    select {
      min-height: 44px;
      border: 1px solid var(--vb-border);
      border-radius: 8px;
      padding: 0 11px;
      background: #fff;
    }

    button {
      min-height: 44px;
      border: 0;
      border-radius: 8px;
      padding: 0 14px;
      color: #fff;
      background: var(--vb-blue-600);
      font-weight: 800;
      cursor: pointer;
    }

    button:disabled {
      opacity: 0.55;
      cursor: not-allowed;
    }

    .secondary {
      border: 1px solid var(--vb-border);
      color: var(--vb-navy-800);
      background: #fff;
    }

    .notice,
    .error,
    .success {
      margin: 14px 0 0;
    }

    .notice {
      color: var(--vb-text-muted);
    }

    .error {
      color: var(--vb-danger);
    }

    .success {
      color: var(--vb-success);
      font-weight: 700;
    }
  `,
})
export class TransferPage implements OnInit {
  protected readonly accounts = inject(AccountsStore);
  protected readonly beneficiaries = inject(BeneficiariesStore);
  protected readonly operations = inject(FinancialOperationsStore);
  private readonly auth = inject(AuthStore);
  private readonly route = inject(ActivatedRoute);
  protected readonly canWrite = () => this.auth.user()?.canWrite === true;
  protected readonly dataReady = computed(
    () =>
      this.accounts.state().status === 'success' &&
      ['success', 'empty'].includes(this.beneficiaries.state().status),
  );
  protected readonly loadingError = computed(() => {
    const accountsState = this.accounts.state();
    const beneficiaryState = this.beneficiaries.state();
    if (accountsState.status === 'error') return accountsState.message;
    if (beneficiaryState.status === 'error') return beneficiaryState.message;
    return '';
  });
  protected readonly formatMoney = formatMoney;
  protected readonly formatDateTime = formatDateTime;
  private readonly formModel = signal<TransferFormModel>({
    accountId: '',
    beneficiaryId: '',
    amount: '',
  });
  protected readonly transferForm = form(this.formModel, (schema) => {
    required(schema.accountId, { message: 'Selecciona una cuenta.' });
    required(schema.beneficiaryId, { message: 'Selecciona un beneficiario.' });
    required(schema.amount, { message: 'Ingresa el importe.' });
  });

  ngOnInit(): void {
    this.loadData();
    const beneficiaryId = this.route.snapshot.queryParamMap.get('beneficiaryId');
    if (beneficiaryId) {
      this.formModel.update((model) => ({ ...model, beneficiaryId }));
    }
  }

  protected loadData(): void {
    void this.accounts.load();
    void this.beneficiaries.load();
  }

  protected async submit(event: SubmitEvent): Promise<void> {
    event.preventDefault();
    if (!this.canWrite()) {
      this.operations.error.set('Regístrese para probar esta función');
      return;
    }
    if (!this.transferForm().valid()) {
      this.operations.error.set('Completa todos los campos.');
      return;
    }
    await this.operations.transfer(this.formModel());
  }
}
