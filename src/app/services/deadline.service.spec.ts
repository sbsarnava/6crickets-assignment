import { TestBed } from '@angular/core/testing';

import { DeadlineService } from './deadline.service';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { Deadline } from '../models/deadline.model';

describe('DeadlineService', () => {
  let service: DeadlineService;
  let httpController: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(DeadlineService);
    httpController = TestBed.inject(HttpTestingController);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getSecondsToDeadline()', () => {
    it('should call http://api.com/api/deadline', () => {
      const mockResponse: Deadline = {
        secondsLeft: 1000,
      };
      service.getSecondsToDeadline().subscribe((data) => {
        expect(data).toEqual(mockResponse);
      });
      const req = httpController.expectOne('http://api.com/api/deadline');
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);
      httpController.verify();
    });
  });

  describe('getSecondsToDeadlineMock()', () => {
    it('should return the 10 secondsLeft deadline object for mock purposes', () => {
      service.getSecondsToDeadlineMock(2).subscribe((data) => {
        expect(data.secondsLeft).toEqual(2);
      });
    });
  });
});
