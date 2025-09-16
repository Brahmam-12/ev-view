import { TestBed } from '@angular/core/testing';

import { UserWebDetailsService } from './user-web-details/user-web-details.service';

describe('UserWebDetailsService', () => {
  let service: UserWebDetailsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UserWebDetailsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
