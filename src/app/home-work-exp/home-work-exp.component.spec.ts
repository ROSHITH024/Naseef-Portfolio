import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HomeWorkExpComponent } from './home-work-exp.component';

describe('HomeWorkExpComponent', () => {
  let component: HomeWorkExpComponent;
  let fixture: ComponentFixture<HomeWorkExpComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [HomeWorkExpComponent]
    });
    fixture = TestBed.createComponent(HomeWorkExpComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
