import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Deadline } from '../models/deadline.model';

@Injectable({
  providedIn: 'root',
})
export class DeadlineService {
  constructor(private readonly httpClient: HttpClient) {}

  /**
   * Returns the deadline object
   * @returns - Observable of type Deadline
   */
  getSecondsToDeadline(): Observable<Deadline> {
    return this.httpClient.get<Deadline>(`http://api.com/api/deadline`);
  }

  /**
   * Returns the mock deadline object
   * @returns Returns the deadline object in a mock environment
   */
  getSecondsToDeadlineMock(mockSeconds: number): Observable<Deadline> {
    return of({ secondsLeft: mockSeconds });
  }
}
