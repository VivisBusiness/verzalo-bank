import { Component, computed, inject, OnInit } from '@angular/core';
import { EmptyState } from '../../../shared/ui/empty-state/empty-state';
import { Skeleton } from '../../../shared/ui/skeleton/skeleton';
import { AccountsOverview, AccountsStore } from '../../accounts/accounts';
import { RecentTransactions, TransactionsStore } from '../../transactions/transactions';
import { DashboardWidgetsStore } from '../data-access/dashboard-widgets.store';
import { FinancialSummaryStore } from '../data-access/financial-summary.store';
import { SummaryPeriod } from '../models/financial-summary.model';
import { AppDownloadBanner } from '../ui/app-download-banner';
import { BeneficiaryList } from '../ui/beneficiary-list';
import { FinancialSummary } from '../ui/financial-summary';
import { HeroBanner } from '../ui/hero-banner';
import { QuickActions } from '../ui/quick-actions';
import { SecurityStatus } from '../ui/security-status';

@Component({
  imports: [
    AccountsOverview,
    RecentTransactions,
    FinancialSummary,
    HeroBanner,
    QuickActions,
    BeneficiaryList,
    SecurityStatus,
    AppDownloadBanner,
    EmptyState,
    Skeleton,
  ],
  template: `
    <section class="dashboard-grid" aria-label="Resumen financiero">
      <div class="primary-column">
        @switch (widgetsStore.state().status) {
          @case ('loading') {
            <app-skeleton width="100%" height="196px" />
            <app-skeleton width="100%" height="64px" />
          }
          @case ('error') {
            <app-empty-state
              [title]="widgetsMessage()"
              description="Intenta cargar nuevamente los accesos."
            >
              <button class="retry-widgets" type="button" (click)="widgetsStore.load()">
                Reintentar
              </button>
            </app-empty-state>
          }
          @case ('success') {
            @if (widgets(); as widgets) {
              <app-hero-banner [hero]="widgets.hero" />
              <app-quick-actions [actions]="widgets.quickActions" />
            }
          }
        }
        <app-financial-summary
          [status]="summaryStore.state().status"
          [summary]="summarySummary()"
          [period]="summaryStore.period()"
          [message]="summaryMessage()"
          (periodChange)="changePeriod($event)"
          (retry)="summaryStore.load(summaryStore.period())"
        />
      </div>
      <aside class="account-column">
        <app-accounts-overview
          [status]="accountsStore.state().status"
          [summary]="accountsSummary()"
          [accounts]="accountsStore.state().accounts"
          [message]="accountsMessage()"
          (retry)="accountsStore.load()"
        />
        @defer (on viewport) {
          @switch (widgetsStore.state().status) {
            @case ('success') {
              @if (widgets(); as widgets) {
                <app-security-status [security]="widgets.security" />
              }
            }
          }
        } @placeholder {
          <app-skeleton width="100%" height="198px" />
        }
      </aside>
      <div class="movement-column">
        <app-recent-transactions
          [status]="transactionsStore.state().status"
          [transactions]="transactionsStore.state().transactions"
          [message]="transactionsMessage()"
          (retry)="transactionsStore.load()"
        />
        @switch (widgetsStore.state().status) {
          @case ('success') {
            @if (widgets(); as widgets) {
              <app-beneficiary-list [beneficiaries]="widgets.beneficiaries" />
            }
          }
        }
        @defer (on viewport) {
          @switch (widgetsStore.state().status) {
            @case ('success') {
              @if (widgets(); as widgets) {
                <app-download-banner [banner]="widgets.appDownload" />
              }
            }
          }
        } @placeholder {
          <app-skeleton width="100%" height="150px" />
        }
      </div>
    </section>
  `,
  styles: `
    :host {
      display: block;
    }

    .dashboard-grid {
      display: grid;
      grid-template-columns: minmax(0, 2fr) minmax(280px, 1fr);
      grid-template-areas:
        'primary account'
        'movement account';
      gap: 18px;
    }

    .primary-column {
      grid-area: primary;
      display: grid;
      align-content: start;
      gap: 16px;
    }

    .account-column {
      grid-area: account;
      display: grid;
      align-content: start;
      gap: 18px;
    }

    .movement-column {
      grid-area: movement;
      display: grid;
      align-content: start;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 18px;
    }

    .retry-widgets {
      min-height: 40px;
      border: 1px solid var(--vb-border);
      border-radius: 8px;
      padding: 0 12px;
      color: var(--vb-navy-800);
      background: var(--vb-surface);
      font-weight: 700;
      cursor: pointer;
    }

    @media (max-width: 900px) {
      .dashboard-grid {
        grid-template-columns: minmax(0, 1fr);
        grid-template-areas:
          'primary'
          'account'
          'movement';
      }

      .movement-column {
        grid-template-columns: minmax(0, 1fr);
      }
    }
  `,
})
export class DashboardPage implements OnInit {
  protected readonly accountsStore = inject(AccountsStore);
  protected readonly transactionsStore = inject(TransactionsStore);
  protected readonly summaryStore = inject(FinancialSummaryStore);
  protected readonly widgetsStore = inject(DashboardWidgetsStore);
  protected readonly accountsSummary = computed(() => {
    const state = this.accountsStore.state();
    return state.status === 'success' ? state.summary : undefined;
  });
  protected readonly accountsMessage = computed(() => {
    const state = this.accountsStore.state();
    return state.status === 'error' ? state.message : '';
  });
  protected readonly transactionsMessage = computed(() => {
    const state = this.transactionsStore.state();
    return state.status === 'error' ? state.message : '';
  });
  protected readonly summarySummary = computed(() => {
    const state = this.summaryStore.state();
    return state.status === 'success' ? state.summary : undefined;
  });
  protected readonly summaryMessage = computed(() => {
    const state = this.summaryStore.state();
    return state.status === 'error' ? state.message : '';
  });
  protected readonly widgets = computed(() => {
    const state = this.widgetsStore.state();
    return state.status === 'success' ? state.widgets : undefined;
  });
  protected readonly widgetsMessage = computed(() => {
    const state = this.widgetsStore.state();
    return state.status === 'error' ? state.message : '';
  });

  ngOnInit(): void {
    void this.accountsStore.load();
    void this.transactionsStore.load();
    void this.summaryStore.load();
    void this.widgetsStore.load();
  }

  protected changePeriod(period: SummaryPeriod): void {
    void this.summaryStore.load(period);
  }
}
