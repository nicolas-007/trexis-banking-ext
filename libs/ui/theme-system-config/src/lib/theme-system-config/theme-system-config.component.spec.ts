import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ThemeSystemConfigComponent } from './theme-system-config.component';

describe('ThemeSystemConfigComponent', () => {
  let component: ThemeSystemConfigComponent;
  let fixture: ComponentFixture<ThemeSystemConfigComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ThemeSystemConfigComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ThemeSystemConfigComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
