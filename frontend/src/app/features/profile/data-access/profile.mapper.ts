import { mapAuthUserDto } from '../../../core/auth/auth.mapper';
import { ProfileDto } from './profile.dto';
import { ProfileModel } from '../models/profile.model';

export function mapProfileDto(dto: ProfileDto): ProfileModel {
  return mapAuthUserDto(dto);
}
