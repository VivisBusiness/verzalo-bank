import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Card } from '../../../shared/ui/card/card';
import { Icon } from '../../../shared/ui/icon/icon';
import { HeroBannerModel } from '../models/dashboard-widgets.model';

@Component({
  selector: 'app-hero-banner',
  imports: [Card, Icon, RouterLink],
  template: `
    <app-card>
      <div class="copy">
        <p>{{ hero().greeting }} <span aria-hidden="true">👋</span></p>
        <h2>{{ hero().title }}</h2>
        <p class="description">{{ hero().description }}</p>
        <a [routerLink]="hero().actionRoute">
          {{ hero().actionLabel }}
          <app-icon name="arrow-right" [size]="16" />
        </a>
      </div>
      <div class="bank-card" aria-hidden="true">
        <div class="brand">
          V <span>Verzalo<br />Bank</span>
        </div>
        <div class="chip"></div>
        <div class="mastercard"><i></i><i></i></div>
      </div>
    </app-card>
  `,
  styles: `
    app-card {
      min-height: 196px;
      position: relative;
      overflow: hidden;
      border: 0;
      color: #fff;
      background:
        radial-gradient(circle at 82% 10%, rgb(255 255 255 / 25%), transparent 22%),
        linear-gradient(135deg, #123d96 0%, #75a4ff 100%);
    }

    .copy {
      position: relative;
      z-index: 2;
      max-width: 58%;
      padding: 22px;
    }

    p,
    h2 {
      margin: 0;
    }

    p {
      font-size: 14px;
    }

    h2 {
      max-width: 420px;
      margin-top: 8px;
      font-size: 24px;
      line-height: 1.12;
    }

    .description {
      margin-top: 8px;
      color: rgb(255 255 255 / 82%);
    }

    a {
      min-height: 44px;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      margin-top: 16px;
      border-radius: 999px;
      padding: 0 14px;
      color: var(--vb-navy-800);
      background: #fff;
      text-decoration: none;
      font-size: 13px;
      font-weight: 800;
    }

    .bank-card {
      position: absolute;
      right: 32px;
      bottom: 18px;
      width: 230px;
      height: 140px;
      transform: rotate(-8deg);
      border-radius: 14px;
      padding: 18px;
      background: linear-gradient(135deg, #071d4a, #0b3c91);
      box-shadow: 0 18px 30px rgb(7 29 74 / 28%);
    }

    .brand {
      display: flex;
      gap: 8px;
      color: #74a5ff;
      font-size: 28px;
      font-weight: 900;
    }

    .brand span {
      color: #fff;
      font-size: 12px;
      line-height: 1;
    }

    .chip {
      width: 38px;
      height: 28px;
      margin-top: 38px;
      border-radius: 6px;
      background: linear-gradient(135deg, #dcc37a, #fff1b5);
    }

    .mastercard {
      position: absolute;
      right: 18px;
      bottom: 16px;
      display: flex;
    }

    .mastercard i {
      width: 30px;
      height: 30px;
      border-radius: 50%;
      background: #eb3d43;
    }

    .mastercard i:last-child {
      margin-left: -12px;
      background: #f6a51c;
    }

    @media (max-width: 720px) {
      app-card {
        min-height: 220px;
      }

      .copy {
        max-width: 100%;
      }

      h2 {
        max-width: 72%;
        font-size: 20px;
      }

      .bank-card {
        right: -70px;
        bottom: -24px;
        transform: rotate(-12deg) scale(0.72);
      }
    }
  `,
})
export class HeroBanner {
  readonly hero = input.required<HeroBannerModel>();
}
