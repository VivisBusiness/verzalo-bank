import { Injectable } from '@angular/core';
import { DashboardWidgetsDto } from './dashboard-widgets.dto';
import { DashboardWidgetsRepository } from './dashboard-widgets.repository';

@Injectable()
export class MockDashboardWidgetsRepository implements DashboardWidgetsRepository {
  async getWidgets(): Promise<DashboardWidgetsDto> {
    await new Promise((resolve) => setTimeout(resolve, 120));
    return {
      hero: {
        greeting: 'Hola, Carlos',
        title: 'Gestiona tus finanzas de forma simple y segura',
        description: 'Transferencias, pagos y más, todo desde un solo lugar.',
        actionLabel: 'Explorar servicios',
        actionRoute: '/accounts',
      },
      quickActions: [
        { id: 'transfer', label: 'Transferir', icon: 'send', route: '/transfers', primary: true },
        {
          id: 'payment',
          label: 'Pagar Servicios',
          icon: 'card',
          route: '/payments',
          primary: false,
        },
        {
          id: 'topup',
          label: 'Recargar Celular',
          icon: 'phone',
          route: '/payments',
          primary: false,
        },
        { id: 'qr', label: 'Pagar QR', icon: 'grid', route: '/payments', primary: false },
      ],
      beneficiaries: [
        { id: 'ml', name: 'María López', initials: 'ML' },
        { id: 'jr', name: 'Juan Ramírez', initials: 'JR' },
        { id: 'pp', name: 'Pedro Pérez', initials: 'PP' },
      ],
      security: {
        title: 'Tu cuenta está protegida',
        description: 'Última revisión: hoy 19:24 AM',
        actionLabel: 'Ver detalles',
        actionRoute: '/security',
      },
      appDownload: {
        title: 'Descarga nuestra app',
        description: 'Administra tus finanzas desde cualquier lugar',
        appStoreLabel: 'Descargar en App Store',
        appStoreUrl: '#',
        playStoreLabel: 'Descargar en Google Play',
        playStoreUrl: '#',
      },
    };
  }
}
