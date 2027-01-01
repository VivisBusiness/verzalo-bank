import { mapDashboardWidgetsDto } from './dashboard-widgets.mapper';

describe('mapDashboardWidgetsDto', () => {
  it('maps widget DTOs to presentational models', () => {
    const model = mapDashboardWidgetsDto({
      hero: {
        greeting: 'Hola',
        title: 'Gestiona tus finanzas',
        description: 'Todo desde un solo lugar',
        actionLabel: 'Explorar',
        actionRoute: '/accounts',
      },
      quickActions: [
        { id: 'transfer', label: 'Transferir', icon: 'send', route: '/transfers', primary: true },
      ],
      beneficiaries: [{ id: 'ml', name: 'María López', initials: 'ML' }],
      security: {
        title: 'Cuenta protegida',
        description: 'Última revisión',
        actionLabel: 'Ver detalles',
        actionRoute: '/security',
      },
      appDownload: {
        title: 'Descarga la app',
        description: 'Desde cualquier lugar',
        appStoreLabel: 'App Store',
        appStoreUrl: '#',
        playStoreLabel: 'Google Play',
        playStoreUrl: '#',
      },
    });

    expect(model.hero.greeting).toBe('Hola');
    expect(model.quickActions[0].primary).toBe(true);
    expect(model.beneficiaries[0].initials).toBe('ML');
  });
});
