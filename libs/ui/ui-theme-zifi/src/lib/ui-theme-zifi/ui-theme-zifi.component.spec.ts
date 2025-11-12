import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UiThemeZifiComponent } from './ui-theme-zifi.component';

describe('UiThemeZifiComponent', () => {
  let component: UiThemeZifiComponent;
  let fixture: ComponentFixture<UiThemeZifiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UiThemeZifiComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(UiThemeZifiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
