import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClockCard } from './clock-card';

describe('ClockCard', () => {
  let component: ClockCard;
  let fixture: ComponentFixture<ClockCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClockCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ClockCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
