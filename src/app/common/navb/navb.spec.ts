import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Navb } from './navb';

describe('Navb', () => {
  let component: Navb;
  let fixture: ComponentFixture<Navb>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Navb]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Navb);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
