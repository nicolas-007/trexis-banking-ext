import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TailwindPresetComponent } from './tailwind-preset.component';

describe('TailwindPresetComponent', () => {
  let component: TailwindPresetComponent;
  let fixture: ComponentFixture<TailwindPresetComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TailwindPresetComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TailwindPresetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
