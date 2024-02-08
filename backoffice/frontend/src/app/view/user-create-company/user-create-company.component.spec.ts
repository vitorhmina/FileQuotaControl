import {ComponentFixture, TestBed} from '@angular/core/testing';

import {UserCreateCompanyComponent} from './user-create-company.component';

describe('HomeComponent', () => {
  let component: UserCreateCompanyComponent;
  let fixture: ComponentFixture<UserCreateCompanyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [UserCreateCompanyComponent]
    })
      .compileComponents();

    fixture = TestBed.createComponent(UserCreateCompanyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
