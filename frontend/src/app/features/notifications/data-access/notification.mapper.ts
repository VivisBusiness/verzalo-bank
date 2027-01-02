import { NotificationDto } from './notification.dto';
import { NotificationModel } from '../models/notification.model';

export function mapNotificationDto(dto: NotificationDto): NotificationModel {
  return {
    id: dto.id,
    title: dto.title,
    message: dto.message,
    read: dto.read,
    createdAt: dto.createdAt,
  };
}
