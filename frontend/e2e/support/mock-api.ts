import { Page } from '@playwright/test';

const user = {
  id: 'demo-user',
  name: 'Usuario Demo',
  email: 'demo@verzalo.local',
  role: 'DEMO',
  canWrite: false,
};

export async function mockApi(page: Page): Promise<void> {
  let authenticated = false;

  await page.route('**/api/**', async (route) => {
    const request = route.request();
    const url = new URL(request.url());
    const path = url.pathname;
    const method = request.method();

    if (path === '/api/auth/csrf') {
      await route.fulfill({
        status: 200,
        headers: { 'set-cookie': 'XSRF-TOKEN=playwright-token; Path=/; SameSite=Lax' },
        json: { token: 'playwright-token' },
      });
      return;
    }

    if (path === '/api/auth/session') {
      await route.fulfill({
        status: authenticated ? 200 : 401,
        json: authenticated ? user : { detail: 'No hay una sesión activa.' },
      });
      return;
    }

    if (path === '/api/auth/demo' && method === 'POST') {
      authenticated = true;
      await route.fulfill({ status: 200, json: user });
      return;
    }

    if (path === '/api/auth/logout' && method === 'POST') {
      authenticated = false;
      await route.fulfill({ status: 204 });
      return;
    }

    if (path === '/api/accounts') {
      await route.fulfill({
        status: 200,
        json: {
          summary: {
            totalBalance: { amount: '12450.75', currency: 'USD' },
            changePercentage: 0,
            changeDirection: 'up',
          },
          accounts: [
            {
              id: 'account-checking',
              name: 'Cuenta Corriente',
              maskedNumber: '**** 4587',
              kind: 'checking',
              balance: { amount: '7250.30', currency: 'USD' },
            },
            {
              id: 'account-savings',
              name: 'Cuenta de Ahorros',
              maskedNumber: '**** 1234',
              kind: 'savings',
              balance: { amount: '5200.45', currency: 'USD' },
            },
          ],
        },
      });
      return;
    }

    if (path === '/api/transactions/recent' || path === '/api/transactions') {
      await route.fulfill({
        status: 200,
        json: [
          {
            id: 'transaction-1',
            description: 'Depósito recibido',
            occurredAt: '2026-11-24T09:15:00Z',
            kind: 'deposit',
            direction: 'credit',
            amount: { amount: '1200.00', currency: 'USD' },
          },
        ],
      });
      return;
    }

    if (path === '/api/dashboard/summary') {
      await route.fulfill({
        status: 200,
        json: {
          period: url.searchParams.get('period') ?? '30d',
          income: { amount: '1200.00', currency: 'USD' },
          expenses: { amount: '364.90', currency: 'USD' },
          netBalance: { amount: '835.10', currency: 'USD' },
          points: [
            { date: '2026-11-01', balance: { amount: '11615.65', currency: 'USD' } },
            { date: '2026-11-24', balance: { amount: '12450.75', currency: 'USD' } },
          ],
        },
      });
      return;
    }

    if (path === '/api/dashboard/widgets') {
      await route.fulfill({
        status: 200,
        json: {
          hero: {
            greeting: 'Hola, Usuario',
            title: 'Gestiona tus finanzas de forma simple y segura',
            description: 'Consulta tus productos y movimientos.',
            actionLabel: 'Explorar servicios',
            actionRoute: '/accounts',
          },
          quickActions: [
            { id: 'transfer', label: 'Transferir', icon: 'send', route: '/transfers', primary: true },
            { id: 'payment', label: 'Pagar Servicios', icon: 'card', route: '/payments', primary: false },
          ],
          beneficiaries: [],
          security: {
            title: 'Tu cuenta está protegida',
            description: 'Tu sesión está protegida.',
            actionLabel: 'Ver detalles',
            actionRoute: '/security',
          },
          appDownload: {
            title: 'Descarga nuestra app',
            description: 'Administra tus finanzas desde cualquier lugar.',
            appStoreLabel: 'App Store',
            appStoreUrl: '#',
            playStoreLabel: 'Google Play',
            playStoreUrl: '#',
          },
        },
      });
      return;
    }

    if (path === '/api/notifications/unread-count') {
      await route.fulfill({ status: 200, json: { count: 0 } });
      return;
    }

    if (path === '/api/beneficiaries') {
      await route.fulfill({ status: 200, json: [] });
      return;
    }

    await route.fulfill({ status: 404, json: { detail: `Unmocked endpoint: ${path}` } });
  });
}
