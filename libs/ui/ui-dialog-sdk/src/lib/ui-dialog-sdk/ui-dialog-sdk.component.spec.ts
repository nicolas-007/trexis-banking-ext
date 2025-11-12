import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UiDialogSdkComponent } from './ui-dialog-sdk.component';

describe('UiDialogSdkComponent', () => {
  let component: UiDialogSdkComponent;
  let fixture: ComponentFixture<UiDialogSdkComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UiDialogSdkComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(UiDialogSdkComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
