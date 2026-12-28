import {
  AppDownloadBannerModel,
  BeneficiaryModel,
  HeroBannerModel,
  QuickActionModel,
  SecurityStatusModel,
} from '../models/dashboard-widgets.model';
import { DashboardWidgetsDto } from './dashboard-widgets.dto';

export interface DashboardWidgetsModel {
  hero: HeroBannerModel;
  quickActions: QuickActionModel[];
  beneficiaries: BeneficiaryModel[];
  security: SecurityStatusModel;
  appDownload: AppDownloadBannerModel;
}

export function mapDashboardWidgetsDto(dto: DashboardWidgetsDto): DashboardWidgetsModel {
  return {
    hero: { ...dto.hero },
    quickActions: dto.quickActions.map((action) => ({ ...action })),
    beneficiaries: dto.beneficiaries.map((beneficiary) => ({ ...beneficiary })),
    security: { ...dto.security },
    appDownload: { ...dto.appDownload },
  };
}
