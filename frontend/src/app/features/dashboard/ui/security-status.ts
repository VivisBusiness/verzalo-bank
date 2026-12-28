import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Card } from '../../../shared/ui/card/card';
import { Icon } from '../../../shared/ui/icon/icon';
import { SecurityStatusModel } from '../models/dashboard-widgets.model';

@Component({
  selector: 'app-security-status',
  imports: [Card, Icon, RouterLink],
  template: `
    <app-card>
      <div class="content">
        <span class="shield" aria-hidden="true"><app-icon name="shield" [size]="28" /></span>
        <div>
          <h2>{{ security().title }}</h2>
          <p>{{ security().description }}</p>
        </div>
      </div>
      <a [routerLink]="security().actionRoute">
        {{ security().actionLabel }}
        <app-icon name="arrow-right" [size]="16" />
      </a>
    </app-card>
  `,
  styles: `
    app-card {
      min-height: 198px;
      position: relative;
      overflow: hidden;
      border: 0;
      padding: 20px;
      color: #fff;
      background:
        radial-gradient(circle at 85% 85%, rgb(76 141 240 / 55%), transparent 20%),
        linear-gradient(135deg, #071d4a, #123d96);
    }

    app-card::after {
      content: '';
      position: absolute;
      right: -28px;
      bottom: -42px;
      width: 130px;
      height: 130px;
      border: 18px solid rgb(255 255 255 / 8%);
      border-radius: 50%;
    }

    .content {
      position: relative;
      z-index: 2;
      display: grid;
      grid-template-columns: 52px 1fr;
      align-items: start;
      gap: 10px;
    }

    .shield {
      width: 52px;
      height: 52px;
      display: grid;
      place-items: center;
      border-radius: 50%;
      color: #7ed9b1;
      background: rgb(255 255 255 / 10%);
    }

    h2,
    p {
      margin: 0;
    }

    h2 {
      font-size: 14px;
    }

    p {
      margin-top: 5px;
      color: rgb(255 255 255 / 72%);
      font-size: 11px;
    }

    a {
      position: relative;
      z-index: 2;
      min-height: 44px;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      margin-top: 60px;
      border-radius: 8px;
      padding: 0 12px;
      color: #fff;
      background: rgb(255 255 255 / 12%);
      text-decoration: none;
      font-size: 12px;
      font-weight: 800;
    }
  `,
})
export class SecurityStatus {
  readonly security = input.required<SecurityStatusModel>();
}
