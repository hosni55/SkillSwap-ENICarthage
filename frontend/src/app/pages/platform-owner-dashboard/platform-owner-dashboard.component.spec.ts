import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlatformOwnerDashboardComponent } from './platform-owner-dashboard.component';

describe('PlatformOwnerDashboardComponent', () => {
  let component: PlatformOwnerDashboardComponent;
  let fixture: ComponentFixture<PlatformOwnerDashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PlatformOwnerDashboardComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PlatformOwnerDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
