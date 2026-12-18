import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DetalleTransferencia } from './detalle-transferencia';

describe('DetalleTransferencia', () => {
  let component: DetalleTransferencia;
  let fixture: ComponentFixture<DetalleTransferencia>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetalleTransferencia],
    }).compileComponents();

    fixture = TestBed.createComponent(DetalleTransferencia);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
