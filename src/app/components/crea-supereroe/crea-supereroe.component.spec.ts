import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreaSupereroeComponent } from './crea-supereroe.component';

describe('CreaSupereroeComponent', () => {
  let component: CreaSupereroeComponent;
  let fixture: ComponentFixture<CreaSupereroeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreaSupereroeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreaSupereroeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
