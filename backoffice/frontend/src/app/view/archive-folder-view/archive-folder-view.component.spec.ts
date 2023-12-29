import {ComponentFixture, TestBed} from '@angular/core/testing';

import {ArchiveFolderViewComponent} from './archive-folder-view.component';

describe('HomeComponent', () => {
  let component: ArchiveFolderViewComponent;
  let fixture: ComponentFixture<ArchiveFolderViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ArchiveFolderViewComponent]
    })
      .compileComponents();

    fixture = TestBed.createComponent(ArchiveFolderViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
