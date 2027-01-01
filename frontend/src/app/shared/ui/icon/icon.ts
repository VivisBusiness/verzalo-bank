import { Component, input } from '@angular/core';

export type IconName =
  | 'arrow-right'
  | 'bell'
  | 'card'
  | 'chevron-down'
  | 'download'
  | 'eye'
  | 'grid'
  | 'help'
  | 'home'
  | 'notification'
  | 'phone'
  | 'plus'
  | 'search'
  | 'send'
  | 'settings'
  | 'shield'
  | 'transfer'
  | 'user'
  | 'users';

@Component({
  selector: 'app-icon',
  template: `
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.9"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      @switch (name()) {
        @case ('home') {
          <path d="M3 11l9-8 9 8" />
          <path d="M5 10v10h14V10" />
          <path d="M9 20v-6h6v6" />
        }
        @case ('card') {
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="M3 10h18" />
        }
        @case ('transfer') {
          <path d="M7 7h13l-3-3" />
          <path d="M17 17H4l3 3" />
          <path d="M20 7l-3 3" />
          <path d="M4 17l3-3" />
        }
        @case ('send') {
          <path d="M21 3L10 14" />
          <path d="M21 3l-7 18-4-7-7-4 18-7z" />
        }
        @case ('phone') {
          <rect x="7" y="2" width="10" height="20" rx="2" />
          <path d="M11 18h2" />
        }
        @case ('grid') {
          <rect x="3" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="3" width="7" height="7" rx="1" />
          <rect x="3" y="14" width="7" height="7" rx="1" />
          <rect x="14" y="14" width="7" height="7" rx="1" />
        }
        @case ('bell') {
          <path d="M18 8a6 6 0 00-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
          <path d="M10 21h4" />
        }
        @case ('notification') {
          <path d="M18 8a6 6 0 00-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
          <path d="M10 21h4" />
        }
        @case ('settings') {
          <circle cx="12" cy="12" r="3" />
          <path
            d="M19.4 15a1.7 1.7 0 00.34 1.88l.06.06-1.86 1.86-.06-.06A1.7 1.7 0 0016 18.4a1.7 1.7 0 00-1 .6 1.7 1.7 0 00-.4 1.1V20h-2.6v-.1A1.7 1.7 0 0011 18.6a1.7 1.7 0 00-1.88.34l-.06.06-1.86-1.86.06-.06A1.7 1.7 0 007.6 15a1.7 1.7 0 00-.6-1 1.7 1.7 0 00-1.1-.4H5.8v-2.6h.1A1.7 1.7 0 007.2 10a1.7 1.7 0 00-.34-1.88l-.06-.06L8.66 6.2l.06.06A1.7 1.7 0 0010.6 6a1.7 1.7 0 001-.6A1.7 1.7 0 0012 4.3V4.2h2.6v.1A1.7 1.7 0 0015.6 6a1.7 1.7 0 001.88-.34l.06-.06 1.86 1.86-.06.06A1.7 1.7 0 0019 9.4a1.7 1.7 0 00.6 1 1.7 1.7 0 001.1.4h.1v2.6h-.1A1.7 1.7 0 0020.4 15z"
          />
        }
        @case ('shield') {
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="M9 12l2 2 4-4" />
        }
        @case ('search') {
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-4-4" />
        }
        @case ('chevron-down') {
          <path d="M6 9l6 6 6-6" />
        }
        @case ('arrow-right') {
          <path d="M5 12h14" />
          <path d="M14 7l5 5-5 5" />
        }
        @case ('eye') {
          <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" />
          <circle cx="12" cy="12" r="3" />
        }
        @case ('plus') {
          <path d="M12 5v14M5 12h14" />
        }
        @case ('help') {
          <circle cx="12" cy="12" r="9" />
          <path d="M9.8 9a2.3 2.3 0 114.1 1.4c-.9.7-1.9 1.2-1.9 2.6" />
          <path d="M12 17h.01" />
        }
        @case ('download') {
          <path d="M12 3v12" />
          <path d="M7 10l5 5 5-5" />
          <path d="M5 21h14" />
        }
        @case ('user') {
          <circle cx="12" cy="8" r="4" />
          <path d="M4 21c.7-4 3.3-6 8-6s7.3 2 8 6" />
        }
        @case ('users') {
          <circle cx="9" cy="8" r="3" />
          <path d="M3 19c.6-3.3 2.6-5 6-5s5.4 1.7 6 5" />
          <circle cx="17" cy="9" r="2" />
          <path d="M15.5 15c2.8.1 4.5 1.4 5 4" />
        }
      }
    </svg>
  `,
  host: {
    '[style.width.px]': 'size()',
    '[style.height.px]': 'size()',
  },
  styles: `
    :host {
      display: inline-flex;
      flex: 0 0 auto;
    }

    svg {
      width: 100%;
      height: 100%;
    }
  `,
})
export class Icon {
  readonly name = input.required<IconName>();
  readonly size = input(20);
}
