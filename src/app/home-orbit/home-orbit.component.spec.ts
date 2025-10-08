import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HomeOrbitComponent } from './home-orbit.component';

describe('HomeOrbitComponent', () => {
  let component: HomeOrbitComponent;
  let fixture: ComponentFixture<HomeOrbitComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [HomeOrbitComponent]
    });
    fixture = TestBed.createComponent(HomeOrbitComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
