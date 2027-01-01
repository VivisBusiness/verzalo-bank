import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Button } from './button';

@Component({
  imports: [Button],
  template: `
    <app-button [disabled]="disabled()" (clicked)="count.update((value) => value + 1)">
      Continuar
    </app-button>
  `,
})
class Host {
  readonly disabled = signal(false);
  readonly count = signal(0);
}

describe('Button', () => {
  it('emits a click only when enabled', async () => {
    await TestBed.configureTestingModule({ imports: [Host] }).compileComponents();
    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();

    const nativeButton = fixture.nativeElement.querySelector('button') as HTMLButtonElement;
    nativeButton.click();
    expect(fixture.componentInstance.count()).toBe(1);

    fixture.componentInstance.disabled.set(true);
    fixture.detectChanges();
    nativeButton.click();
    expect(fixture.componentInstance.count()).toBe(1);
  });
});
