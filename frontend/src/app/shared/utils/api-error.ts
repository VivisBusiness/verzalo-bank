import { HttpErrorResponse } from '@angular/common/http';

export function getApiErrorMessage(error: unknown, fallback: string): string {
  if (
    error instanceof HttpErrorResponse &&
    typeof error.error === 'object' &&
    error.error !== null &&
    'detail' in error.error &&
    typeof error.error.detail === 'string' &&
    error.error.detail.trim()
  ) {
    return error.error.detail;
  }
  return fallback;
}
