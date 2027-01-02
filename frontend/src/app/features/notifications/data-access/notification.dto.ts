export interface NotificationDto {
  id: string;
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
}

export interface UnreadCountDto {
  count: number;
}
