import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ApiTransactionsRepository } from './api-transactions.repository';

describe('ApiTransactionsRepository', () => {
  let repository: ApiTransactionsRepository;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        ApiTransactionsRepository,
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    });
    repository = TestBed.inject(ApiTransactionsRepository);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('maps the top-up filter to the backend enum spelling', async () => {
    const result = repository.getTransactions({
      query: '',
      kind: 'topup',
      from: '',
      to: '',
    });
    const request = http.expectOne(
      (candidate) => candidate.url === '/api/transactions',
    );

    expect(request.request.params.get('kind')).toBe('TOP_UP');
    request.flush([]);
    await expect(result).resolves.toEqual([]);
  });
});
