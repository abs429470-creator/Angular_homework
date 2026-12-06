import { fakeAsync, TestBed, tick } from '@angular/core/testing';
import { AppComponent } from './app.component';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
    }).compileComponents();
  });

  it('should show the annual summary for a manager after permissions load', fakeAsync(() => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Loading user permissions...');

    tick(10000);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('app-annual-financial-summary')).not.toBeNull();
  }));

  it('should show the customer list for a secretary after permissions load', fakeAsync(() => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.componentInstance.userRole = 'secretary';
    fixture.detectChanges();

    tick(10000);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('app-customer-list')).not.toBeNull();
    expect(fixture.nativeElement.querySelector('app-annual-financial-summary')).toBeNull();
  }));
});
