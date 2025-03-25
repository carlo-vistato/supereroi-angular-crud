import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DettaglioSupereroeComponent } from './dettaglio-supereroe.component';

describe('DettaglioSupereroeComponent', () => {
  let component: DettaglioSupereroeComponent;
  let fixture: ComponentFixture<DettaglioSupereroeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DettaglioSupereroeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DettaglioSupereroeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
