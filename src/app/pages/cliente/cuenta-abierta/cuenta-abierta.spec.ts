import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CuentaAbierta } from './cuenta-abierta';

describe('CuentaAbierta', () => {
  let component: CuentaAbierta;
  let fixture: ComponentFixture<CuentaAbierta>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CuentaAbierta],
    }).compileComponents();

    fixture = TestBed.createComponent(CuentaAbierta);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
