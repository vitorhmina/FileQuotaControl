import {ComponentFixture, TestBed} from '@angular/core/testing';

import {RecyclingFolderViewComponent} from './recycling-folder-view.component';

describe('HomeComponent', () => {
  let component: RecyclingFolderViewComponent;
  let fixture: ComponentFixture<RecyclingFolderViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [RecyclingFolderViewComponent]
    })
      .compileComponents();

    fixture = TestBed.createComponent(RecyclingFolderViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
