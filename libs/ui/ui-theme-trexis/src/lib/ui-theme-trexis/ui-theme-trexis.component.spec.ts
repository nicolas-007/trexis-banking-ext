import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UiThemeTrexisComponent } from './ui-theme-trexis.component';

describe('UiThemeTrexisComponent', () => {
  let component: UiThemeTrexisComponent;
  let fixture: ComponentFixture<UiThemeTrexisComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UiThemeTrexisComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(UiThemeTrexisComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
