import { Component, input, output } from '@angular/core';
import { Avatar } from '../../shared/ui/avatar/avatar';
import { Icon } from '../../shared/ui/icon/icon';

@Component({
  selector: 'app-topbar',
  imports: [Avatar, Icon],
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

      <button class="global-search" type="button" aria-label="Buscar movimientos y beneficiarios">
        <app-icon name="search" [size]="18" />
        <span>Buscar movimientos, beneficiarios...</span>
        <kbd>⌘K</kbd>
      </button>

      <div class="actions">
        <button class="icon-button" type="button" aria-label="3 notificaciones nuevas">
          <app-icon name="bell" [size]="20" />
          <span class="notification-count" aria-hidden="true">3</span>
        </button>

        <details class="user-menu">
          <summary aria-label="Abrir menú de Carlos Rodriguez">
            <app-avatar name="Carlos Rodriguez" [size]="38" />
            <span class="user-copy">
              <strong>Carlos Rodriguez</strong>
              <small>Cliente Premium</small>
            </span>
            <app-icon name="chevron-down" [size]="16" />
          </summary>
          <div class="menu-popover">
            <button type="button">Mi perfil</button>
            <button type="button">Cerrar sesión</button>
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

    .menu-popover button {
      min-height: 40px;
      border: 0;
      border-radius: 8px;
      padding: 0 10px;
      background: transparent;
      text-align: left;
      cursor: pointer;
    }

    .menu-popover button:hover {
      background: var(--vb-surface-muted);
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

      .global-search kbd,
      .global-search span,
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
  readonly menuOpen = input(false);
  readonly menuToggle = output<void>();
}
