import { inject, Injectable, signal } from '@angular/core';
import { NotificationsApi } from './notifications.api';
import { NotificationModel } from '../models/notification.model';
import { mapNotificationDto } from './notification.mapper';

export type NotificationsState =
  | { status: 'loading'; notifications: readonly NotificationModel[] }
  | { status: 'success'; notifications: readonly NotificationModel[] }
  | { status: 'empty'; notifications: readonly NotificationModel[] }
  | { status: 'error'; notifications: readonly NotificationModel[]; message: string };

@Injectable({ providedIn: 'root' })
export class NotificationsStore {
  private readonly api = inject(NotificationsApi);
  readonly state = signal<NotificationsState>({ status: 'loading', notifications: [] });
  readonly unreadCount = signal(0);
  readonly unreadCountError = signal('');
  readonly mutationError = signal('');

  async load(): Promise<void> {
    this.state.set({ status: 'loading', notifications: [] });
    try {
      const notifications = (await this.api.list()).map(mapNotificationDto);
      this.setNotifications(notifications);
      this.unreadCount.set(notifications.filter((notification) => !notification.read).length);
    } catch {
      this.state.set({
        status: 'error',
        notifications: [],
        message: 'No pudimos cargar tus notificaciones.',
      });
    }
  }

  async loadUnreadCount(): Promise<void> {
    this.unreadCountError.set('');
    try {
      this.unreadCount.set((await this.api.unreadCount()).count);
    } catch {
      this.unreadCountError.set('No se pudo actualizar el contador de notificaciones.');
    }
  }

  async markRead(id: string): Promise<boolean> {
    this.mutationError.set('');
    try {
      const updated = mapNotificationDto(await this.api.markRead(id));
      const state = this.state();
      if (state.status === 'success') {
        this.setNotifications(
          state.notifications.map((item) => (item.id === id ? updated : item)),
        );
      }
      this.unreadCount.update((count) => Math.max(count - 1, 0));
      return true;
    } catch {
      this.mutationError.set('No se pudo actualizar la notificación.');
      return false;
    }
  }

  private setNotifications(notifications: readonly NotificationModel[]): void {
    this.state.set(
      notifications.length
        ? { status: 'success', notifications }
        : { status: 'empty', notifications: [] },
    );
  }
}
