import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UiToastSdkComponent } from './ui-toast-sdk.component';

describe('UiToastSdkComponent', () => {
  let component: UiToastSdkComponent;
  let fixture: ComponentFixture<UiToastSdkComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UiToastSdkComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(UiToastSdkComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
