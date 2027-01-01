import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Icon } from '../../../shared/ui/icon/icon';
import { QuickActionModel } from '../models/dashboard-widgets.model';

@Component({
  selector: 'app-quick-actions',
  imports: [Icon, RouterLink],
  template: `
    <nav class="quick-actions" aria-label="Acciones rápidas">
      @for (action of actions(); track action.id) {
        <a [routerLink]="action.route" [class.primary]="action.primary">
          <app-icon [name]="action.icon" [size]="22" />
          <span>{{ action.label }}</span>
          <app-icon name="arrow-right" [size]="16" />
        </a>
      }
    </nav>
  `,
  styles: `
    .quick-actions {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 10px;
    }

    a {
      min-height: 64px;
      display: grid;
      grid-template-columns: 24px 1fr 16px;
      align-items: center;
      gap: 8px;
      border: 1px solid var(--vb-border);
      border-radius: 12px;
      padding: 8px 12px;
      color: var(--vb-navy-800);
      background: var(--vb-surface);
      text-decoration: none;
      font-size: 12px;
      font-weight: 800;
    }

    a.primary {
      border: 0;
      color: #fff;
      background: linear-gradient(135deg, #123d96, #1f59bd);
    }

    @media (max-width: 720px) {
      .quick-actions {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }
  `,
})
export class QuickActions {
  readonly actions = input<readonly QuickActionModel[]>([]);
}
