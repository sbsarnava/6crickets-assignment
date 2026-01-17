import { Component, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { DeadlineService } from './services/deadline.service';
import { Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit, OnDestroy {
  protected readonly title = signal('6crickets-assignment');
  private unsubscribe$ = new Subject<void>();

  private deadlineService = inject(DeadlineService);
  secondsLeft = signal(0);

  /**
   * On Init Lifecycle method
   */
  ngOnInit(): void {
    this.deadlineService
      .getSecondsToDeadlineMock(10)
      .pipe(takeUntil(this.unsubscribe$))
      .subscribe((deadlineResponse) => {
        if (deadlineResponse?.secondsLeft > 0) {
          this.secondsLeft.set(deadlineResponse?.secondsLeft);
          const interval = setInterval(() => {
            if (this.secondsLeft() > 0) {
              this.secondsLeft.set(this.secondsLeft() - 1);
            } else {
              clearInterval(interval);
            }
          }, 1000);
        } else {
          this.secondsLeft.set(0);
        }
      });
  }

  /**
   * OnDestroy Lifecycle method
   */
  ngOnDestroy(): void {
    this.unsubscribe$.next();
    this.unsubscribe$.complete();
  }
}
