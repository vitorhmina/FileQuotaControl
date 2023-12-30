import {ComponentFixture, TestBed} from '@angular/core/testing';

import {FolderTagComponent} from './folder-tag.component';

describe('HomeComponent', () => {
  let component: FolderTagComponent;
  let fixture: ComponentFixture<FolderTagComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [FolderTagComponent]
    })
      .compileComponents();

    fixture = TestBed.createComponent(FolderTagComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
