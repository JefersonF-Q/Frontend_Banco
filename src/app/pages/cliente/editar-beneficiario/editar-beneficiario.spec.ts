import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EditarBeneficiario } from './editar-beneficiario';

describe('EditarBeneficiario', () => {
  let component: EditarBeneficiario;
  let fixture: ComponentFixture<EditarBeneficiario>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditarBeneficiario],
    }).compileComponents();

    fixture = TestBed.createComponent(EditarBeneficiario);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
