import {ComponentFixture, TestBed} from '@angular/core/testing';

import {RootFolderViewComponent} from './root-folder-view.component';

describe('HomeComponent', () => {
  let component: RootFolderViewComponent;
  let fixture: ComponentFixture<RootFolderViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [RootFolderViewComponent]
    })
      .compileComponents();

    fixture = TestBed.createComponent(RootFolderViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
