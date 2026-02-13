import { TestBed } from '@angular/core/testing';

import { ActionServiceTs } from './action.service';

describe('ActionServiceTs', () => {
  let service: ActionServiceTs;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ActionServiceTs);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
