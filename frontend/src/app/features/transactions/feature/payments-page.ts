import { Component, inject, OnInit, signal } from '@angular/core';
import { FormField, form, required } from '@angular/forms/signals';
import { ActivatedRoute } from '@angular/router';
import { AuthStore } from '../../../core/auth/auth.store';
import { AccountsStore } from '../../accounts/data-access/accounts.store';
import { FinancialOperationsStore } from '../data-access/financial-operations.store';
import { formatMoney } from '../../../shared/utils/money';
import { formatDateTime } from '../../../shared/utils/dates';

type PaymentMode = 'service' | 'topup';

interface ServicePaymentForm {
  accountId: string;
  serviceName: string;
  reference: string;
  amount: string;
}

interface TopUpForm {
  accountId: string;
  carrier: string;
  phone: string;
  amount: string;
}

@Component({
  imports: [FormField],
  template: `
    <section class="page" aria-labelledby="payments-title">
      <header>
        <h1 id="payments-title">Pagos y recargas</h1>
        <p>Prueba operaciones simuladas. No se conecta a servicios ni bancos reales.</p>
      </header>

      <nav class="tabs" aria-label="Tipo de operación">
        <button type="button" [attr.aria-pressed]="mode() === 'service'" (click)="mode.set('service')">
          Pago de servicio
        </button>
        <button type="button" [attr.aria-pressed]="mode() === 'topup'" (click)="mode.set('topup')">
          Recarga celular
        </button>
      </nav>

      <section class="panel">
        @let accountState = accounts.state();
        @if (accountState.status === 'error') {
          <p class="error" role="alert">{{ accountState.message }}</p>
          <button type="button" class="secondary" (click)="accounts.load()">Reintentar</button>
        } @else if (accountState.status !== 'success') {
          <p role="status">Cargando cuentas…</p>
        } @else if (mode() === 'service') {
          <form (submit)="submitPayment($event)">
            <label>
              Cuenta de origen
              <select [formField]="paymentForm.accountId">
                <option value="">Selecciona una cuenta</option>
                @for (account of accountState.accounts; track account.id) {
                  <option [value]="account.id">{{ account.name }} · {{ account.maskedNumber }}</option>
                }
              </select>
            </label>
            <label>
              Servicio
              <input autocomplete="organization" [formField]="paymentForm.serviceName" />
            </label>
            <label>
              Referencia
              <input autocomplete="off" [formField]="paymentForm.reference" />
            </label>
            <label>
              Importe (USD)
              <input type="text" inputmode="decimal" autocomplete="off" [formField]="paymentForm.amount" />
            </label>
            <button type="submit" [disabled]="!canWrite() || operations.busy()">
              {{ operations.busy() ? 'Procesando…' : 'Pagar servicio' }}
            </button>
          </form>
        } @else {
          <form (submit)="submitTopUp($event)">
            <label>
              Cuenta de origen
              <select [formField]="topUpForm.accountId">
                <option value="">Selecciona una cuenta</option>
                @for (account of accountState.accounts; track account.id) {
                  <option [value]="account.id">{{ account.name }} · {{ account.maskedNumber }}</option>
                }
              </select>
            </label>
            <label>
              Operador
              <input autocomplete="organization" [formField]="topUpForm.carrier" />
            </label>
            <label>
              Teléfono
              <input type="tel" autocomplete="tel" [formField]="topUpForm.phone" />
            </label>
            <label>
              Importe (USD)
              <input type="text" inputmode="decimal" autocomplete="off" [formField]="topUpForm.amount" />
            </label>
            <button type="submit" [disabled]="!canWrite() || operations.busy()">
              {{ operations.busy() ? 'Procesando…' : 'Realizar recarga' }}
            </button>
          </form>
        }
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

    header p {
      margin: 0;
      color: var(--vb-text-muted);
    }

    .tabs {
      display: flex;
      gap: 8px;
    }

    .tabs button {
      min-height: 42px;
      border: 1px solid var(--vb-border);
      border-radius: 9px;
      padding: 0 14px;
      color: var(--vb-navy-800);
      background: #fff;
      cursor: pointer;
    }

    .tabs button[aria-pressed='true'] {
      border-color: var(--vb-blue-600);
      color: #fff;
      background: var(--vb-blue-600);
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

    form button,
    .secondary {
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
export class PaymentsPage implements OnInit {
  protected readonly accounts = inject(AccountsStore);
  protected readonly operations = inject(FinancialOperationsStore);
  private readonly auth = inject(AuthStore);
  private readonly route = inject(ActivatedRoute);
  protected readonly canWrite = () => this.auth.user()?.canWrite === true;
  protected readonly mode = signal<PaymentMode>('service');
  protected readonly formatMoney = formatMoney;
  protected readonly formatDateTime = formatDateTime;

  private readonly paymentModel = signal<ServicePaymentForm>({
    accountId: '',
    serviceName: '',
    reference: '',
    amount: '',
  });
  protected readonly paymentForm = form(this.paymentModel, (schema) => {
    required(schema.accountId, { message: 'Selecciona una cuenta.' });
    required(schema.serviceName, { message: 'Ingresa el servicio.' });
    required(schema.reference, { message: 'Ingresa la referencia.' });
    required(schema.amount, { message: 'Ingresa el importe.' });
  });

  private readonly topUpModel = signal<TopUpForm>({
    accountId: '',
    carrier: '',
    phone: '',
    amount: '',
  });
  protected readonly topUpForm = form(this.topUpModel, (schema) => {
    required(schema.accountId, { message: 'Selecciona una cuenta.' });
    required(schema.carrier, { message: 'Ingresa el operador.' });
    required(schema.phone, { message: 'Ingresa el teléfono.' });
    required(schema.amount, { message: 'Ingresa el importe.' });
  });

  ngOnInit(): void {
    void this.accounts.load();
    if (this.route.snapshot.queryParamMap.get('type') === 'topup') this.mode.set('topup');
  }

  async submitPayment(event: SubmitEvent): Promise<void> {
    event.preventDefault();
    if (!this.canWrite()) {
      this.operations.error.set('Regístrese para probar esta función');
      return;
    }
    if (!this.paymentForm().valid()) {
      this.operations.error.set('Completa todos los campos.');
      return;
    }
    await this.operations.pay(this.paymentModel());
  }

  async submitTopUp(event: SubmitEvent): Promise<void> {
    event.preventDefault();
    if (!this.canWrite()) {
      this.operations.error.set('Regístrese para probar esta función');
      return;
    }
    if (!this.topUpForm().valid()) {
      this.operations.error.set('Completa todos los campos.');
      return;
    }
    await this.operations.topUp(this.topUpModel());
  }
}
