import { ComponentFixture, TestBed } from '@angular/core/testing';
import { WorkspacesUiComponent } from './workspaces-ui.component';

describe('WorkspacesUiComponent', () => {
  let component: WorkspacesUiComponent;
  let fixture: ComponentFixture<WorkspacesUiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WorkspacesUiComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(WorkspacesUiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
