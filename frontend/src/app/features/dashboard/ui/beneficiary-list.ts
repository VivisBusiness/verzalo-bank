import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Avatar } from '../../../shared/ui/avatar/avatar';
import { Card } from '../../../shared/ui/card/card';
import { Icon } from '../../../shared/ui/icon/icon';
import { BeneficiaryModel } from '../models/dashboard-widgets.model';

@Component({
  selector: 'app-beneficiary-list',
  imports: [Card, Avatar, Icon, RouterLink],
  template: `
    <app-card>
      <header>
        <h2>Beneficiarios</h2>
        <a routerLink="/beneficiaries">Ver todos <app-icon name="arrow-right" [size]="16" /></a>
      </header>
      <div class="beneficiaries">
        @for (beneficiary of beneficiaries(); track beneficiary.id) {
          <a
            [routerLink]="['/transfers']"
            [queryParams]="{ beneficiaryId: beneficiary.id }"
            [attr.aria-label]="'Transferir a ' + beneficiary.name"
          >
            <app-avatar [name]="beneficiary.name" [size]="44" />
            <span>{{ beneficiary.name }}</span>
          </a>
        }
        <a routerLink="/beneficiaries" aria-label="Agregar beneficiario" class="add">
          <span class="plus" aria-hidden="true"><app-icon name="plus" [size]="20" /></span>
          <span>Agregar</span>
        </a>
      </div>
    </app-card>
  `,
  styles: `
    app-card {
      min-height: 168px;
      padding: 16px;
    }

    header {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    h2 {
      margin: 0;
      font-size: 15px;
    }

    header a {
      display: flex;
      align-items: center;
      gap: 4px;
      color: var(--vb-navy-800);
      text-decoration: none;
      font-size: 12px;
      font-weight: 800;
    }

    .beneficiaries {
      display: grid;
      grid-template-columns: repeat(4, minmax(56px, 1fr));
      gap: 8px;
      margin-top: 18px;
    }

    button,
    .beneficiaries a {
      min-width: 0;
      display: grid;
      justify-items: center;
      gap: 7px;
      border: 0;
      color: var(--vb-text);
      background: transparent;
      cursor: pointer;
      font-size: 11px;
      text-decoration: none;
    }

    button span:last-child,
    .beneficiaries a span:last-child {
      max-width: 80px;
      line-height: 1.15;
      text-align: center;
    }

    .plus {
      width: 44px;
      height: 44px;
      display: grid;
      place-items: center;
      border-radius: 50%;
      color: var(--vb-navy-800);
      background: var(--vb-surface-muted);
    }
  `,
})
export class BeneficiaryList {
  readonly beneficiaries = input<readonly BeneficiaryModel[]>([]);
}
