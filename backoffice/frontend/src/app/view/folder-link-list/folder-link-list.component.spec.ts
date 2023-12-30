import {ComponentFixture, TestBed} from '@angular/core/testing';

import {FolderLinkListComponent} from './folder-link-list.component';

describe('HomeComponent', () => {
  let component: FolderLinkListComponent;
  let fixture: ComponentFixture<FolderLinkListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [FolderLinkListComponent]
    })
      .compileComponents();

    fixture = TestBed.createComponent(FolderLinkListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
