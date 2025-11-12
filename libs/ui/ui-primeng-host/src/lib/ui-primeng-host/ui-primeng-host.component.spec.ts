import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UiPrimengHostComponent } from './ui-primeng-host.component';

describe('UiPrimengHostComponent', () => {
  let component: UiPrimengHostComponent;
  let fixture: ComponentFixture<UiPrimengHostComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UiPrimengHostComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(UiPrimengHostComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
