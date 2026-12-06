/// <reference types="jasmine" />

import { TestBed } from '@angular/core/testing';

import { LanguageDateForFormsService } from './language-date-for-forms.service';

describe('LanguageDateForFormsService', () => {
  let service: LanguageDateForFormsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LanguageDateForFormsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
