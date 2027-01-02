import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { ChangePasswordRequest, ProfileDto, UpdateProfileRequest } from './profile.dto';

@Injectable()
export class ProfileApi {
  private readonly http = inject(HttpClient);

  get(): Promise<ProfileDto> {
    return firstValueFrom(this.http.get<ProfileDto>('/api/profile'));
  }

  update(request: UpdateProfileRequest): Promise<ProfileDto> {
    return firstValueFrom(this.http.patch<ProfileDto>('/api/profile', request));
  }

  changePassword(request: ChangePasswordRequest): Promise<void> {
    return firstValueFrom(this.http.put<void>('/api/profile/password', request));
  }

  delete(): Promise<void> {
    return firstValueFrom(this.http.delete<void>('/api/profile'));
  }
}
