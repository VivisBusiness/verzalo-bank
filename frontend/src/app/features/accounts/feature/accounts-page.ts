import { Component, computed, inject, OnInit } from '@angular/core';
import { AccountsOverview } from '../ui/accounts-overview';
import { AccountsStore } from '../data-access/accounts.store';

@Component({
  imports: [AccountsOverview],
  template: `
    <section class="page" aria-labelledby="accounts-title">
      <header>
        <h1 id="accounts-title">Mis cuentas</h1>
        <p>Consulta tus cuentas y saldos disponibles.</p>
      </header>
      <app-accounts-overview
        [status]="store.state().status"
        [summary]="summary()"
        [accounts]="store.state().accounts"
        [message]="message()"
        (retry)="store.load()"
      />
    </section>
  `,
  styles: `
    .page {
      display: grid;
      gap: 18px;
      max-width: 860px;
      margin: 0 auto;
    }

    h1 {
      margin: 0 0 6px;
      color: var(--vb-navy-950);
      font-size: 24px;
    }

    p {
      margin: 0;
      color: var(--vb-text-muted);
    }
  `,
})
export class AccountsPage implements OnInit {
  protected readonly store = inject(AccountsStore);
  protected readonly summary = computed(() => {
    const state = this.store.state();
    return state.status === 'success' ? state.summary : undefined;
  });
  protected readonly message = computed(() => {
    const state = this.store.state();
    return state.status === 'error' ? state.message : '';
  });

  ngOnInit(): void {
    void this.store.load();
  }
}
