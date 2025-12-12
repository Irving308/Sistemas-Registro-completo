import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProfesoresList } from './profesor-list.component';

describe('ProfesoresList', () => {
  let component: ProfesoresList;
  let fixture: ComponentFixture<ProfesoresList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProfesoresList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProfesoresList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
