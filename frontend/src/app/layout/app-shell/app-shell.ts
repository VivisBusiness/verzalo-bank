import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AuthStore } from '../../core/auth/auth.store';
import { NotificationsStore } from '../../features/notifications/data-access/notifications.store';
import { Sidebar } from '../sidebar/sidebar';
import { Topbar } from '../topbar/topbar';

@Component({
  selector: 'app-shell',
  imports: [RouterOutlet, Sidebar, Topbar],
  template: `
    <a class="skip-link" href="#main-content">Saltar al contenido principal</a>
    <div class="shell">
      <button
        class="backdrop"
        type="button"
        aria-label="Cerrar menú"
        [class.visible]="mobileMenuOpen()"
        (click)="mobileMenuOpen.set(false)"
      ></button>
      <app-sidebar
        [mobileOpen]="mobileMenuOpen()"
        [isAdmin]="auth.user()?.role === 'ADMIN'"
        (mobileClose)="mobileMenuOpen.set(false)"
      />
      <div class="workspace">
        <app-topbar
          [menuOpen]="mobileMenuOpen()"
          [user]="auth.user()"
          [notificationCount]="notifications.unreadCount()"
          [notificationError]="notifications.unreadCountError()"
          (menuToggle)="mobileMenuOpen.update((open) => !open)"
        />
        <main id="main-content" class="content" tabindex="-1">
          <router-outlet />
        </main>
      </div>
    </div>
  `,
  styles: `
    .skip-link {
      position: fixed;
      z-index: 100;
      top: 8px;
      left: 8px;
      transform: translateY(-160%);
      border-radius: 8px;
      padding: 10px 14px;
      color: #fff;
      background: var(--vb-navy-950);
      text-decoration: none;
      font-weight: 800;
    }

    .skip-link:focus {
      transform: translateY(0);
    }
    :host {
      display: block;
      min-height: 100dvh;
    }

    .shell {
      display: grid;
      grid-template-columns: 220px minmax(0, 1fr);
      min-height: 100dvh;
    }

    .workspace {
      min-width: 0;
      background: var(--vb-surface-muted);
    }

    .content {
      min-height: calc(100dvh - 76px);
      padding: 22px 22px 32px;
    }

    .backdrop {
      display: none;
    }

    @media (max-width: 1180px) and (min-width: 721px) {
      .shell {
        grid-template-columns: 76px minmax(0, 1fr);
      }
    }

    @media (max-width: 720px) {
      .shell {
        display: block;
      }

      .content {
        min-height: calc(100dvh - 68px);
        padding: 16px;
      }

      .backdrop {
        position: fixed;
        z-index: 30;
        inset: 0;
        width: 100%;
        height: 100%;
        border: 0;
        background: rgb(7 29 74 / 45%);
        opacity: 0;
        pointer-events: none;
      }

      .backdrop.visible {
        display: block;
        opacity: 1;
        pointer-events: auto;
      }
    }
  `,
})
export class AppShell implements OnInit {
  protected readonly auth = inject(AuthStore);
  protected readonly notifications = inject(NotificationsStore);
  protected readonly mobileMenuOpen = signal(false);

  ngOnInit(): void {
    void this.notifications.loadUnreadCount();
  }
}
