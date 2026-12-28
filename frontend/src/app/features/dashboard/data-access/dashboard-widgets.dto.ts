export interface DashboardWidgetsDto {
  hero: {
    greeting: string;
    title: string;
    description: string;
    actionLabel: string;
    actionRoute: string;
  };
  quickActions: {
    id: string;
    label: string;
    icon: 'send' | 'card' | 'phone' | 'grid';
    route: string;
    primary: boolean;
  }[];
  beneficiaries: { id: string; name: string; initials: string }[];
  security: {
    title: string;
    description: string;
    actionLabel: string;
    actionRoute: string;
  };
  appDownload: {
    title: string;
    description: string;
    appStoreLabel: string;
    appStoreUrl: string;
    playStoreLabel: string;
    playStoreUrl: string;
  };
}
