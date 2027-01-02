import { Component, inject, OnInit } from '@angular/core';
import { AuthStore } from '../../../core/auth/auth.store';
import { formatDateTime } from '../../../shared/utils/dates';
import { NotificationsStore } from '../data-access/notifications.store';

@Component({
  template: `
    <section class="page" aria-labelledby="notifications-title">
      <header>
        <h1 id="notifications-title">Notificaciones</h1>
        <p>Actualizaciones recientes de tu actividad y cuenta.</p>
      </header>
      @if (store.mutationError()) {
        <p class="error" role="alert">{{ store.mutationError() }}</p>
      }
      @if (!canWrite()) {
        <p class="notice" role="note">Regístrese para probar esta función</p>
      }
      @let state = store.state();
      @switch (state.status) {
        @case ('loading') {
          <p role="status">Cargando notificaciones…</p>
        }
        @case ('error') {
          <p class="error" role="alert">{{ state.message }}</p>
          <button type="button" class="secondary" (click)="store.load()">Reintentar</button>
        }
        @case ('empty') {
          <p class="empty">No tienes notificaciones.</p>
        }
        @case ('success') {
          <ul>
            @for (notification of state.notifications; track notification.id) {
              <li [class.unread]="!notification.read">
                <div>
                  <h2>{{ notification.title }}</h2>
                  <p>{{ notification.message }}</p>
                  <small>{{ formatDateTime(notification.createdAt) }}</small>
                </div>
                @if (!notification.read) {
                  <button
                    type="button"
                    class="secondary"
                    [disabled]="!canWrite()"
                    (click)="store.markRead(notification.id)"
                  >
                    Marcar como leída
                  </button>
                } @else {
                  <span class="read-label">Leída</span>
                }
              </li>
            }
          </ul>
        }
      }
    </section>
  `,
  styles: `
    .page {
      display: grid;
      gap: 16px;
      max-width: 900px;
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

    ul {
      display: grid;
      gap: 10px;
      margin: 0;
      padding: 0;
      list-style: none;
    }

    li {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 18px;
      border: 1px solid var(--vb-border);
      border-radius: var(--vb-radius-md);
      padding: 16px;
      background: var(--vb-surface);
    }

    li.unread {
      border-left: 4px solid var(--vb-blue-600);
    }

    h2 {
      margin: 0 0 6px;
      font-size: 16px;
    }

    li p {
      margin: 0 0 6px;
      color: var(--vb-text-muted);
    }

    small,
    .read-label,
    .notice {
      color: var(--vb-text-muted);
      font-size: 13px;
    }

    button {
      min-height: 40px;
      border: 1px solid var(--vb-border);
      border-radius: 8px;
      padding: 0 12px;
      color: var(--vb-navy-800);
      background: #fff;
      font-weight: 700;
      cursor: pointer;
    }

    button:disabled {
      opacity: 0.55;
      cursor: not-allowed;
    }

    .error {
      color: var(--vb-danger);
    }

    .empty {
      border: 1px solid var(--vb-border);
      border-radius: var(--vb-radius-md);
      padding: 28px;
      color: var(--vb-text-muted);
      background: #fff;
      text-align: center;
    }

    @media (max-width: 620px) {
      li {
        align-items: flex-start;
        flex-direction: column;
      }
    }
  `,
})
export class NotificationsPage implements OnInit {
  protected readonly store = inject(NotificationsStore);
  private readonly auth = inject(AuthStore);
  protected readonly canWrite = () => this.auth.user()?.canWrite === true;
  protected readonly formatDateTime = formatDateTime;

  ngOnInit(): void {
    void this.store.load();
  }
}
