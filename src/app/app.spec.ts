import { ComponentFixture, fakeAsync, TestBed, tick } from '@angular/core/testing';
import { App } from './app';
import { DeadlineService } from './services/deadline.service';
import { Deadline } from './models/deadline.model';
import { of } from 'rxjs';

describe('App', () => {
  let deadlineService: DeadlineService;
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [DeadlineService],
    }).compileComponents();
    deadlineService = TestBed.inject(DeadlineService);
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  describe('should render HTML elements', () => {
    let fixture: ComponentFixture<App>;
    let compiled: HTMLElement;
    let deadlineServiceSpy;

    beforeEach(async () => {});

    it('should show welcome when secondsToLeft is 0', async () => {
      deadlineServiceSpy = vitest
        .spyOn(DeadlineService.prototype, 'getSecondsToDeadlineMock')
        .mockReturnValue(of({ secondsLeft: 0 } satisfies Deadline));
      fixture = TestBed.createComponent(App);
      await fixture.whenStable();
      compiled = fixture.nativeElement as HTMLElement;
      expect(compiled.querySelector('span')?.textContent).toStrictEqual('Welcome !');
    });

    it("should render text 'Seconds left to deadline: 10' ", async () => {
      deadlineServiceSpy = vitest
        .spyOn(DeadlineService.prototype, 'getSecondsToDeadlineMock')
        .mockReturnValue(of({ secondsLeft: 10 } satisfies Deadline));
      fixture = TestBed.createComponent(App);
      await fixture.whenStable();
      compiled = fixture.nativeElement as HTMLElement;
      expect(compiled.querySelector('span')?.textContent).toStrictEqual(
        'Seconds left to deadline: 10',
      );
    });
  });
});
