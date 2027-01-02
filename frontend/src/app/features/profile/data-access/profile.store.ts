import { inject, Injectable, signal } from '@angular/core';
import { ProfileApi } from './profile.api';
import { getApiErrorMessage } from '../../../shared/utils/api-error';
import { ChangePasswordRequest, UpdateProfileRequest } from './profile.dto';
import { ProfileModel } from '../models/profile.model';
import { mapProfileDto } from './profile.mapper';

export type ProfileState =
  | { status: 'loading'; profile: null }
  | { status: 'success'; profile: ProfileModel }
  | { status: 'error'; profile: null; message: string };

@Injectable()
export class ProfileStore {
  private readonly api = inject(ProfileApi);
  readonly state = signal<ProfileState>({ status: 'loading', profile: null });
  readonly busy = signal(false);
  readonly mutationError = signal('');

  async load(): Promise<void> {
    this.state.set({ status: 'loading', profile: null });
    try {
      this.state.set({ status: 'success', profile: mapProfileDto(await this.api.get()) });
    } catch {
      this.state.set({
        status: 'error',
        profile: null,
        message: 'No pudimos cargar tu perfil.',
      });
    }
  }

  async update(request: UpdateProfileRequest): Promise<ProfileModel | null> {
    this.busy.set(true);
    this.mutationError.set('');
    try {
      const profile = mapProfileDto(await this.api.update(request));
      this.state.set({ status: 'success', profile });
      return profile;
    } catch (error: unknown) {
      this.mutationError.set(getApiErrorMessage(error, 'No se pudo actualizar el perfil. Inténtalo nuevamente.'));
      return null;
    } finally {
      this.busy.set(false);
    }
  }

  async changePassword(request: ChangePasswordRequest): Promise<boolean> {
    this.busy.set(true);
    this.mutationError.set('');
    try {
      await this.api.changePassword(request);
      return true;
    } catch (error: unknown) {
      this.mutationError.set(
        getApiErrorMessage(error, 'No se pudo cambiar la contraseña. Verifica la contraseña actual.'),
      );
      return false;
    } finally {
      this.busy.set(false);
    }
  }

  async deleteAccount(): Promise<boolean> {
    this.busy.set(true);
    this.mutationError.set('');
    try {
      await this.api.delete();
      return true;
    } catch (error: unknown) {
      this.mutationError.set(getApiErrorMessage(error, 'No se pudo eliminar la cuenta.'));
      return false;
    } finally {
      this.busy.set(false);
    }
  }
}
