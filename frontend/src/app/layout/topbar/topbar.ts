import { Component, inject, input, output, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthStore } from '../../core/auth/auth.store';
import { AuthUser } from '../../core/auth/auth.models';
import { Avatar } from '../../shared/ui/avatar/avatar';
import { Icon } from '../../shared/ui/icon/icon';

@Component({
  selector: 'app-topbar',
  imports: [Avatar, Icon, RouterLink],
  template: `
    <header class="topbar">
      <button
        class="menu-button"
        type="button"
        aria-label="Abrir menú"
        aria-controls="mobile-navigation"
        [attr.aria-expanded]="menuOpen()"
        (click)="menuToggle.emit()"
      >
        <app-icon name="grid" [size]="20" />
      </button>

      <div class="global-search" role="search">
        <app-icon name="search" [size]="18" />
        <input
          type="search"
          aria-label="Buscar movimientos"
          placeholder="Buscar movimientos..."
          [value]="searchQuery()"
          (input)="updateSearchQuery($event)"
          (keydown.enter)="searchMovements()"
        />
        <button type="button" aria-label="Buscar movimientos" (click)="searchMovements()">
          <kbd>Enter</kbd>
        </button>
      </div>

      <div class="actions">
        <a
          class="icon-button"
          routerLink="/notifications"
          [attr.aria-label]="notificationCount() + ' notificaciones sin leer'"
        >
          <app-icon name="bell" [size]="20" />
          @if (notificationCount() > 0) {
            <span class="notification-count" aria-hidden="true">{{ notificationCount() }}</span>
          }
          @if (notificationError()) {
            <span class="sr-only" role="status">{{ notificationError() }}</span>
          }
        </a>

        <details class="user-menu">
          <summary [attr.aria-label]="'Abrir menú de ' + displayName()">
            <app-avatar [name]="displayName()" [size]="38" />
            <span class="user-copy">
              <strong>{{ displayName() }}</strong>
              <small>{{ user()?.canWrite ? 'Cliente' : 'Demo de solo lectura' }}</small>
            </span>
            <app-icon name="chevron-down" [size]="16" />
          </summary>
          <div class="menu-popover">
            <a routerLink="/settings">Mi perfil</a>
            <button type="button" [disabled]="signingOut()" (click)="logout()">Cerrar sesión</button>
            @if (logoutError()) {
              <p role="alert">{{ logoutError() }}</p>
            }
          </div>
        </details>
      </div>
    </header>
  `,
  styles: `
    :host {
      display: block;
      height: 76px;
      background: var(--vb-surface);
      border-bottom: 1px solid rgb(223 231 243 / 70%);
    }

    .topbar {
      height: 76px;
      display: grid;
      grid-template-columns: minmax(280px, 520px) 1fr;
      align-items: center;
      gap: 20px;
      padding: 0 22px;
    }

    .menu-button {
      display: none;
    }

    .global-search {
      height: 46px;
      display: grid;
      grid-template-columns: 20px 1fr auto;
      align-items: center;
      gap: 10px;
      border: 1px solid transparent;
      border-radius: 10px;
      padding: 0 14px;
      color: var(--vb-text-muted);
      background: #edf3fa;
      text-align: left;
      cursor: pointer;
      text-decoration: none;
    }

    .global-search input {
      width: 100%;
      min-width: 0;
      border: 0;
      outline: 0;
      color: var(--vb-text);
      background: transparent;
    }

    .global-search input::placeholder {
      color: var(--vb-text-muted);
      opacity: 1;
    }

    .global-search button {
      border: 0;
      padding: 2px 6px;
      color: var(--vb-text-muted);
      background: transparent;
      cursor: pointer;
    }

    kbd {
      border: 0;
      color: var(--vb-text-muted);
      background: transparent;
      font-family: inherit;
      font-size: 12px;
    }

    .actions {
      justify-self: end;
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .icon-button {
      position: relative;
      width: 44px;
      height: 44px;
      display: grid;
      place-items: center;
      border: 0;
      border-radius: 50%;
      color: var(--vb-navy-800);
      background: transparent;
      cursor: pointer;
      text-decoration: none;
    }

    .notification-count {
      position: absolute;
      top: 2px;
      right: 2px;
      min-width: 18px;
      height: 18px;
      display: grid;
      place-items: center;
      border: 2px solid #fff;
      border-radius: 999px;
      color: #fff;
      background: #ef4f5f;
      font-size: 9px;
      font-weight: 800;
    }

    .sr-only {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip: rect(0 0 0 0);
      white-space: nowrap;
    }

    .user-menu {
      position: relative;
    }

    .user-menu summary {
      display: grid;
      grid-template-columns: 38px minmax(120px, auto) 16px;
      align-items: center;
      gap: 9px;
      list-style: none;
      cursor: pointer;
    }

    .user-menu summary::-webkit-details-marker {
      display: none;
    }

    .user-copy {
      display: grid;
      line-height: 1.15;
    }

    .user-copy strong {
      font-size: 13px;
    }

    .user-copy small {
      margin-top: 3px;
      color: var(--vb-text-muted);
      font-size: 11px;
    }

    .menu-popover {
      position: absolute;
      z-index: 20;
      top: calc(100% + 10px);
      right: 0;
      width: 180px;
      display: grid;
      gap: 4px;
      border: 1px solid var(--vb-border);
      border-radius: 10px;
      padding: 6px;
      background: #fff;
      box-shadow: var(--vb-shadow-card);
    }

    .menu-popover button,
    .menu-popover a {
      min-height: 40px;
      display: flex;
      align-items: center;
      border: 0;
      border-radius: 8px;
      padding: 0 10px;
      color: var(--vb-text);
      background: transparent;
      text-align: left;
      cursor: pointer;
      text-decoration: none;
      font-size: 13px;
    }

    .menu-popover button:hover,
    .menu-popover a:hover {
      background: var(--vb-surface-muted);
    }

    .menu-popover p {
      margin: 0;
      padding: 6px 10px;
      color: var(--vb-danger);
      font-size: 12px;
    }

    @media (max-width: 720px) {
      :host,
      .topbar {
        height: 68px;
      }

      .topbar {
        grid-template-columns: 44px minmax(0, 1fr) auto;
        gap: 8px;
        padding-inline: 10px;
      }

      .menu-button {
        width: 44px;
        height: 44px;
        display: grid;
        place-items: center;
        border: 0;
        border-radius: 50%;
        color: var(--vb-navy-800);
        background: var(--vb-surface-muted);
      }

      .global-search {
        height: 44px;
        grid-template-columns: 20px 1fr;
      }

      .global-search button,
      .user-copy {
        display: none;
      }

      .actions {
        gap: 2px;
      }

      .icon-button {
        display: none;
      }

      .user-menu summary {
        grid-template-columns: 38px;
      }

      .user-menu summary > app-icon {
        display: none;
      }
    }
  `,
})
export class Topbar {
  private readonly auth = inject(AuthStore);
  private readonly router = inject(Router);
  readonly menuOpen = input(false);
  readonly user = input<AuthUser | null>(null);
  readonly notificationCount = input(0);
  readonly notificationError = input('');
  readonly menuToggle = output<void>();
  protected readonly signingOut = signal(false);
  protected readonly logoutError = signal('');
  protected readonly searchQuery = signal('');

  protected displayName(): string {
    return this.user()?.name ?? 'Usuario';
  }

  protected updateSearchQuery(event: Event): void {
    if (event.target instanceof HTMLInputElement) {
      this.searchQuery.set(event.target.value);
    }
  }

  protected searchMovements(): void {
    const query = this.searchQuery().trim();
    void this.router.navigate(['/movements'], {
      queryParams: { query: query || null },
    });
  }

  protected async logout(): Promise<void> {
    if (this.signingOut()) return;
    this.signingOut.set(true);
    this.logoutError.set('');
    try {
      await this.auth.logout();
      await this.router.navigateByUrl('/login');
    } catch {
      this.logoutError.set('No se pudo cerrar la sesión. Inténtalo nuevamente.');
    } finally {
      this.signingOut.set(false);
    }
  }
}
