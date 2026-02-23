import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RestaurantManagement } from './restaurant-management';

describe('RestaurantManagement', () => {
  let component: RestaurantManagement;
  let fixture: ComponentFixture<RestaurantManagement>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RestaurantManagement]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RestaurantManagement);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
