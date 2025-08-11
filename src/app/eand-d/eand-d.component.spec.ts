import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EandDComponent } from './eand-d.component';

describe('EandDComponent', () => {
  let component: EandDComponent;
  let fixture: ComponentFixture<EandDComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [EandDComponent]
    });
    fixture = TestBed.createComponent(EandDComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
