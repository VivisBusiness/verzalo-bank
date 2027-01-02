import { AuthUserDto } from '../../../core/auth/auth.dto';

export type ProfileDto = AuthUserDto;

export interface UpdateProfileRequest {
  name: string;
}

export interface ChangePasswordRequest {
  currentPassword: string;
  newPassword: string;
}
