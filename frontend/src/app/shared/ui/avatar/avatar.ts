import { Component, computed, input } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';

@Component({
  selector: 'app-avatar',
  imports: [NgOptimizedImage],
  template: `
    @if (src(); as imageSrc) {
      <img [ngSrc]="imageSrc" [alt]="alt()" [width]="size()" [height]="size()" />
    } @else {
      <span [attr.aria-label]="alt()" role="img">{{ initials() }}</span>
    }
  `,
  host: {
    '[style.width.px]': 'size()',
    '[style.height.px]': 'size()',
  },
  styles: `
    :host {
      display: inline-grid;
      flex: 0 0 auto;
      place-items: center;
      overflow: hidden;
      border-radius: 50%;
      background: var(--vb-blue-100);
    }

    img,
    span {
      width: 100%;
      height: 100%;
    }

    img {
      object-fit: cover;
    }

    span {
      display: grid;
      place-items: center;
      color: var(--vb-navy-800);
      font-weight: 800;
      letter-spacing: -0.02em;
    }
  `,
})
export class Avatar {
  readonly name = input('');
  readonly src = input<string>();
  readonly size = input(40);
  readonly alt = input('Avatar');
  readonly initials = computed(() =>
    this.name()
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part.charAt(0).toUpperCase())
      .join(''),
  );
}
