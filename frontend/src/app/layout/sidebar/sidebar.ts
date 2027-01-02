import { Component, input, output } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Icon, IconName } from '../../shared/ui/icon/icon';

interface NavItem {
  label: string;
  path: string;
  icon: IconName;
  badge?: number;
}

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive, Icon],
  host: {
    '[class.mobile-open]': 'mobileOpen()',
  },
  template: `
    <aside
      id="mobile-navigation"
      class="sidebar"
      [class.mobile-open]="mobileOpen()"
      aria-label="Navegación principal"
    >
      <a class="brand" routerLink="/dashboard" aria-label="Verzalo Bank, inicio">
        <span class="brand-mark" aria-hidden="true">V</span>
        <span class="brand-name">Verzalo<br />Bank</span>
      </a>

      <button
        class="close-menu"
        type="button"
        aria-label="Cerrar menú"
        (click)="mobileClose.emit()"
      >
        ×
      </button>

      <nav class="nav" aria-label="Secciones">
        @for (item of primaryItems; track item.path) {
          <a
            class="nav-item"
            [routerLink]="item.path"
            routerLinkActive="active"
            [attr.aria-label]="item.label"
            (click)="mobileClose.emit()"
          >
            <app-icon [name]="item.icon" [size]="18" />
            <span class="nav-label">{{ item.label }}</span>
            @if (item.badge) {
              <span class="nav-badge" [attr.aria-label]="item.badge + ' notificaciones'">
                {{ item.badge }}
              </span>
            }
            @if (isAdmin()) {
              <a class="nav-item" routerLink="/admin" routerLinkActive="active">
                <app-icon name="settings" [size]="18" />
                <span class="nav-label">Administración</span>
              </a>
            }
          </a>
        }
      </nav>

      <nav class="nav secondary" aria-label="Configuración y soporte">
        @for (item of secondaryItems; track item.path) {
          <a
            class="nav-item"
            [routerLink]="item.path"
            routerLinkActive="active"
            [attr.aria-label]="item.label"
            (click)="mobileClose.emit()"
          >
            <app-icon [name]="item.icon" [size]="18" />
            <span class="nav-label">{{ item.label }}</span>
          </a>
        }
      </nav>

      <section class="promo" aria-label="Funciones premium">
        <app-icon name="download" [size]="24" />
        <strong>Tu banco, más cerca de ti</strong>
        <span>Descubre todas las funcionalidades</span>
        <a routerLink="/dashboard">Explorar <span aria-hidden="true">→</span></a>
      </section>
    </aside>
  `,
  styles: `
    :host {
      position: relative;
      z-index: 40;
    }

    .sidebar {
      position: sticky;
      top: 0;
      width: 220px;
      height: 100dvh;
      display: flex;
      flex-direction: column;
      padding: 24px 14px 18px;
      color: #fff;
      background: linear-gradient(180deg, #071d4a 0%, #0b2a66 58%, #123d96 100%);
    }

    .brand {
      height: 56px;
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 0 10px;
      color: #fff;
      text-decoration: none;
    }

    .brand-mark {
      width: 36px;
      height: 36px;
      display: grid;
      place-items: center;
      border-radius: 10px;
      color: #82aaff;
      background: linear-gradient(135deg, #1e65c6, #75a4ff);
      font-size: 25px;
      font-weight: 900;
      transform: skew(-8deg);
    }

    .brand-name {
      font-size: 15px;
      line-height: 1.05;
      font-weight: 800;
    }

    .close-menu {
      display: none;
    }

    .nav {
      display: grid;
      gap: 4px;
      margin-top: 14px;
    }

    .nav.secondary {
      margin-top: auto;
      margin-bottom: 14px;
    }

    .nav-item {
      min-height: 44px;
      display: grid;
      grid-template-columns: 20px 1fr auto;
      align-items: center;
      gap: 10px;
      border-radius: 9px;
      padding: 0 12px;
      color: rgb(255 255 255 / 72%);
      text-decoration: none;
      font-size: 13px;
      font-weight: 700;
    }

    .nav-item:hover,
    .nav-item.active {
      color: #fff;
      background: rgb(255 255 255 / 12%);
    }

    .nav-item.active {
      box-shadow: inset 3px 0 0 #78a8ff;
    }

    .nav-badge {
      min-width: 20px;
      height: 20px;
      display: grid;
      place-items: center;
      border-radius: 999px;
      color: #fff;
      background: #ef4f5f;
      font-size: 11px;
    }

    .promo {
      min-height: 124px;
      flex: 0 0 auto;
      display: grid;
      gap: 5px;
      border-radius: 12px;
      padding: 12px 14px;
      background: linear-gradient(135deg, rgb(255 255 255 / 12%), rgb(76 141 240 / 30%));
    }

    .promo strong,
    .promo span,
    .promo a {
      max-width: 150px;
    }

    .promo strong {
      font-size: 13px;
    }

    .promo span {
      color: rgb(255 255 255 / 72%);
      font-size: 11px;
    }

    .promo a {
      min-height: 34px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-radius: 8px;
      padding: 0 10px;
      color: #fff;
      background: rgb(255 255 255 / 14%);
      text-decoration: none;
      font-size: 12px;
    }

    @media (max-width: 1180px) and (min-width: 721px) {
      .sidebar {
        width: 76px;
        align-items: center;
        padding-inline: 10px;
      }

      .brand {
        padding: 0;
      }

      .brand-name,
      .nav-label,
      .nav-badge,
      .promo {
        display: none;
      }

      .nav {
        width: 100%;
      }

      .nav-item {
        width: 44px;
        margin-inline: auto;
        grid-template-columns: 1fr;
        justify-items: center;
        padding: 0;
      }
    }

    @media (max-width: 720px) {
      :host {
        position: fixed;
        z-index: 40;
        inset: 0 auto 0 0;
        width: min(280px, 82vw);
        height: 100dvh;
        pointer-events: none;
      }

      :host(.mobile-open) {
        pointer-events: auto;
      }

      .sidebar {
        width: min(280px, 82vw);
        overflow-y: auto;
        overscroll-behavior: contain;
        transform: translateX(-100%);
        transition: transform 180ms ease;
      }

      .sidebar.mobile-open {
        transform: translateX(0);
      }

      .close-menu {
        position: absolute;
        top: 12px;
        right: 12px;
        width: 40px;
        height: 40px;
        display: grid;
        place-items: center;
        border: 0;
        border-radius: 50%;
        color: #fff;
        background: rgb(255 255 255 / 12%);
        font-size: 24px;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .sidebar {
        transition: none;
      }
    }
  `,
})
export class Sidebar {
  readonly mobileOpen = input(false);
  readonly isAdmin = input(false);
  readonly mobileClose = output<void>();

  protected readonly primaryItems: NavItem[] = [
    { label: 'Inicio', path: '/dashboard', icon: 'home' },
    { label: 'Mis Cuentas', path: '/accounts', icon: 'card' },
    { label: 'Transferencias', path: '/transfers', icon: 'transfer' },
    { label: 'Beneficiarios', path: '/beneficiaries', icon: 'users' },
    { label: 'Movimientos', path: '/movements', icon: 'transfer' },
    { label: 'Pagos y Servicios', path: '/payments', icon: 'card' },
    { label: 'Notificaciones', path: '/notifications', icon: 'bell', badge: 3 },
  ];

  protected readonly secondaryItems: NavItem[] = [
    { label: 'Ayuda', path: '/help', icon: 'help' },
    { label: 'Configuración', path: '/settings', icon: 'settings' },
  ];
}
