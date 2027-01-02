import { inject, Injectable, signal } from '@angular/core';
import { BeneficiaryRequest } from './beneficiary.dto';
import { BENEFICIARIES_REPOSITORY } from './beneficiaries.repository';
import { getApiErrorMessage } from '../../../shared/utils/api-error';
import { BeneficiaryModel } from '../models/beneficiary.model';
import { mapBeneficiaryDto } from './beneficiary.mapper';

export type BeneficiariesState =
  | { status: 'loading'; beneficiaries: readonly BeneficiaryModel[] }
  | { status: 'success'; beneficiaries: readonly BeneficiaryModel[] }
  | { status: 'empty'; beneficiaries: readonly BeneficiaryModel[] }
  | { status: 'error'; beneficiaries: readonly BeneficiaryModel[]; message: string };

@Injectable()
export class BeneficiariesStore {
  private readonly repository = inject(BENEFICIARIES_REPOSITORY);
  readonly state = signal<BeneficiariesState>({ status: 'loading', beneficiaries: [] });
  readonly busy = signal(false);
  readonly mutationError = signal('');

  async load(): Promise<void> {
    this.state.set({ status: 'loading', beneficiaries: [] });
    try {
      this.setBeneficiaries((await this.repository.list()).map(mapBeneficiaryDto));
    } catch {
      this.state.set({
        status: 'error',
        beneficiaries: [],
        message: 'No pudimos cargar tus beneficiarios.',
      });
    }
  }

  async save(id: string | null, request: BeneficiaryRequest): Promise<boolean> {
    this.busy.set(true);
    this.mutationError.set('');
    try {
      const savedDto = id
        ? await this.repository.update(id, request)
        : await this.repository.create(request);
      const saved = mapBeneficiaryDto(savedDto);
      const current = this.currentBeneficiaries();
      const updated = id
        ? current.map((beneficiary) => (beneficiary.id === id ? saved : beneficiary))
        : [saved, ...current];
      this.setBeneficiaries(updated);
      return true;
    } catch (error: unknown) {
      this.mutationError.set(
        getApiErrorMessage(
          error,
          'No se pudo guardar el beneficiario. Revisa los datos e inténtalo otra vez.',
        ),
      );
      return false;
    } finally {
      this.busy.set(false);
    }
  }

  async delete(id: string): Promise<boolean> {
    this.busy.set(true);
    this.mutationError.set('');
    try {
      await this.repository.delete(id);
      this.setBeneficiaries(this.currentBeneficiaries().filter((item) => item.id !== id));
      return true;
    } catch (error: unknown) {
      this.mutationError.set(
        getApiErrorMessage(error, 'No se pudo eliminar el beneficiario. Inténtalo nuevamente.'),
      );
      return false;
    } finally {
      this.busy.set(false);
    }
  }

  private currentBeneficiaries(): readonly BeneficiaryModel[] {
    const state = this.state();
    return state.status === 'success' || state.status === 'empty' ? state.beneficiaries : [];
  }

  private setBeneficiaries(beneficiaries: readonly BeneficiaryModel[]): void {
    this.state.set(
      beneficiaries.length
        ? { status: 'success', beneficiaries }
        : { status: 'empty', beneficiaries: [] },
    );
  }
}
