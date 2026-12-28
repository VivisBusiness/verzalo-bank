import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./features/dashboard/feature/dashboard-page').then((module) => module.DashboardPage),
  },
  ...[
    ['accounts', 'Mis cuentas'],
    ['transfers', 'Transferencias'],
    ['beneficiaries', 'Beneficiarios'],
    ['movements', 'Movimientos'],
    ['payments', 'Pagos y servicios'],
    ['notifications', 'Notificaciones'],
    ['security', 'Seguridad'],
    ['help', 'Ayuda'],
    ['settings', 'Configuración'],
  ].map(([path, title]) => ({
    path,
    loadComponent: () =>
      import('./shared/ui/feature-placeholder/feature-placeholder').then(
        (module) => module.FeaturePlaceholder,
      ),
    data: { title },
  })),
  { path: '**', redirectTo: 'dashboard' },
];
