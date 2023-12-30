import {ComponentFixture, TestBed} from '@angular/core/testing';

import {DocumentTagComponent} from './document-tag.component';

describe('HomeComponent', () => {
  let component: DocumentTagComponent;
  let fixture: ComponentFixture<DocumentTagComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DocumentTagComponent]
    })
      .compileComponents();

    fixture = TestBed.createComponent(DocumentTagComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
