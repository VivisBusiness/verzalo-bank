import { Component, input } from '@angular/core';
import { Card } from '../../../shared/ui/card/card';
import { AppDownloadBannerModel } from '../models/dashboard-widgets.model';

@Component({
  selector: 'app-download-banner',
  imports: [Card],
  template: `
    <app-card>
      <div class="phone" aria-hidden="true">
        <span>V</span>
      </div>
      <div class="copy">
        <h2>{{ banner().title }}</h2>
        <p>{{ banner().description }}</p>
        <div class="stores">
          @if (availableStoreUrl(banner().appStoreUrl)) {
            <a [href]="banner().appStoreUrl" [attr.aria-label]="banner().appStoreLabel"
              > App Store</a
            >
          } @else {
            <span>{{ banner().appStoreLabel }}</span>
          }
          @if (availableStoreUrl(banner().playStoreUrl)) {
            <a [href]="banner().playStoreUrl" [attr.aria-label]="banner().playStoreLabel"
              >▶ Google Play</a
            >
          } @else {
            <span>{{ banner().playStoreLabel }}</span>
          }
        </div>
      </div>
    </app-card>
  `,
  styles: `
    app-card {
      min-height: 150px;
      position: relative;
      overflow: hidden;
      border: 0;
      color: #fff;
      background:
        radial-gradient(circle at 84% 20%, rgb(255 255 255 / 18%), transparent 24%),
        linear-gradient(135deg, #123d96, #4c8df0);
    }

    .phone {
      position: absolute;
      left: 24px;
      bottom: -18px;
      width: 72px;
      height: 138px;
      display: grid;
      place-items: center;
      border: 5px solid #071d4a;
      border-radius: 18px;
      background: linear-gradient(135deg, #081f50, #123d96);
      transform: rotate(-7deg);
    }

    .phone span {
      color: #74a5ff;
      font-size: 28px;
      font-weight: 900;
    }

    .copy {
      position: relative;
      z-index: 2;
      margin-left: 112px;
      padding: 20px 18px 16px 0;
    }

    h2,
    p {
      margin: 0;
    }

    h2 {
      font-size: 16px;
    }

    p {
      margin-top: 6px;
      color: rgb(255 255 255 / 82%);
      font-size: 12px;
    }

    .stores {
      display: flex;
      gap: 8px;
      margin-top: 16px;
    }

    .stores a,
    .stores span {
      min-height: 34px;
      display: inline-flex;
      align-items: center;
      border: 1px solid rgb(255 255 255 / 20%);
      border-radius: 6px;
      padding: 0 8px;
      color: #fff;
      background: rgb(7 29 74 / 70%);
      text-decoration: none;
      font-size: 10px;
      font-weight: 800;
    }
  `,
})
export class AppDownloadBanner {
  readonly banner = input.required<AppDownloadBannerModel>();

  protected availableStoreUrl(url: string): boolean {
    return url.startsWith('https://');
  }
}
