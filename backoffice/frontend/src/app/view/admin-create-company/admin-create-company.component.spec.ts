import {ComponentFixture, TestBed} from '@angular/core/testing';

import {AdminCreateCompanyComponent} from './admin-create-company.component';

describe('HomeComponent', () => {
  let component: AdminCreateCompanyComponent;
  let fixture: ComponentFixture<AdminCreateCompanyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AdminCreateCompanyComponent]
    })
      .compileComponents();

    fixture = TestBed.createComponent(AdminCreateCompanyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
