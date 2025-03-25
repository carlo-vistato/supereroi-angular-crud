import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListaSupereroiComponent } from './lista-supereroi.component';

describe('ListaSupereroiComponent', () => {
  let component: ListaSupereroiComponent;
  let fixture: ComponentFixture<ListaSupereroiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListaSupereroiComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListaSupereroiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
