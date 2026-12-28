export interface HeroBannerModel {
  greeting: string;
  title: string;
  description: string;
  actionLabel: string;
  actionRoute: string;
}

export interface QuickActionModel {
  id: string;
  label: string;
  icon: 'send' | 'card' | 'phone' | 'grid';
  route: string;
  primary: boolean;
}

export interface BeneficiaryModel {
  id: string;
  name: string;
  initials: string;
}

export interface SecurityStatusModel {
  title: string;
  description: string;
  actionLabel: string;
  actionRoute: string;
}

export interface AppDownloadBannerModel {
  title: string;
  description: string;
  appStoreLabel: string;
  appStoreUrl: string;
  playStoreLabel: string;
  playStoreUrl: string;
}
