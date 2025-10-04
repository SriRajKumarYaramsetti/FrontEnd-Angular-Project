import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Leela } from './leela';

describe('Leela', () => {
  let component: Leela;
  let fixture: ComponentFixture<Leela>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Leela]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Leela);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
