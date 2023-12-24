import {ComponentFixture, TestBed} from '@angular/core/testing';

import {ApiIndexPageComponent} from './api-index-page.component';

describe('ApiIndexComponent', () => {
  let component: ApiIndexPageComponent;
  let fixture: ComponentFixture<ApiIndexPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ApiIndexPageComponent]
    })
      .compileComponents();

    fixture = TestBed.createComponent(ApiIndexPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
