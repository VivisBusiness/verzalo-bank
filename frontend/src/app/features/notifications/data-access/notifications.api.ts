import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { NotificationDto, UnreadCountDto } from './notification.dto';

@Injectable({ providedIn: 'root' })
export class NotificationsApi {
  private readonly http = inject(HttpClient);

  list(): Promise<NotificationDto[]> {
    return firstValueFrom(this.http.get<NotificationDto[]>('/api/notifications'));
  }

  unreadCount(): Promise<UnreadCountDto> {
    return firstValueFrom(
      this.http.get<UnreadCountDto>('/api/notifications/unread-count'),
    );
  }

  markRead(id: string): Promise<NotificationDto> {
    return firstValueFrom(
      this.http.patch<NotificationDto>(
        `/api/notifications/${encodeURIComponent(id)}/read`,
        {},
      ),
    );
  }
}
