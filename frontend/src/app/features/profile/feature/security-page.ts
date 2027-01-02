import { Component, inject, OnInit } from '@angular/core';
import { ProfileStore } from '../data-access/profile.store';

@Component({
  template: `
    <section class="page" aria-labelledby="security-title">
      <header>
        <h1 id="security-title">Seguridad</h1>
        <p>Controles de acceso y protección de tu sesión.</p>
      </header>
      @let state = profile.state();
      @switch (state.status) {
        @case ('loading') {
          <p role="status">Cargando estado de seguridad…</p>
        }
        @case ('error') {
          <p class="error" role="alert">{{ state.message }}</p>
          <button type="button" (click)="profile.load()">Reintentar</button>
        }
        @case ('success') {
          <section class="panel">
            <h2>Sesión protegida</h2>
            <p>La sesión usa una cookie HttpOnly y las escrituras requieren protección CSRF.</p>
            <dl>
              <div><dt>Cuenta</dt><dd>{{ state.profile.email }}</dd></div>
              <div><dt>Tipo de acceso</dt><dd>{{ accessLabel() }}</dd></div>
            </dl>
          </section>
          <section class="panel">
            <h2>Buenas prácticas</h2>
            <ul>
              <li>Usa una contraseña única de al menos 8 caracteres.</li>
              <li>Cierra tu sesión al terminar, especialmente en dispositivos compartidos.</li>
              <li>El servidor valida los permisos en cada operación.</li>
            </ul>
          </section>
        }
      }
    </section>
  `,
  styles: `
    .page {
      display: grid;
      gap: 16px;
      max-width: 760px;
      margin: 0 auto;
    }

    h1 {
      margin: 0 0 6px;
      color: var(--vb-navy-950);
      font-size: 24px;
    }

    h2 {
      margin-top: 0;
      font-size: 17px;
    }

    header p {
      margin: 0;
      color: var(--vb-text-muted);
    }

    .panel {
      border: 1px solid var(--vb-border);
      border-radius: var(--vb-radius-md);
      padding: 18px;
      background: var(--vb-surface);
      box-shadow: var(--vb-shadow-card);
    }

    dl {
      display: grid;
      gap: 10px;
      margin-bottom: 0;
    }

    dl div {
      display: flex;
      justify-content: space-between;
      gap: 10px;
      border-top: 1px solid var(--vb-border);
      padding-top: 10px;
    }

    dt {
      color: var(--vb-text-muted);
    }

    dd {
      margin: 0;
      overflow-wrap: anywhere;
      font-weight: 700;
    }

    li {
      margin: 8px 0;
      line-height: 1.5;
    }

    button {
      min-height: 42px;
      border: 1px solid var(--vb-border);
      border-radius: 8px;
      padding: 0 12px;
      color: var(--vb-navy-800);
      background: #fff;
      cursor: pointer;
    }

    .error {
      color: var(--vb-danger);
    }
  `,
})
export class SecurityPage implements OnInit {
  protected readonly profile = inject(ProfileStore);

  ngOnInit(): void {
    void this.profile.load();
  }

  protected accessLabel(): string {
    const state = this.profile.state();
    if (state.status !== 'success') return '';
    return state.profile.canWrite ? 'Cliente registrado' : 'Demo de solo lectura';
  }
}
