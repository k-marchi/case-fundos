import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-fundo-filtros',
  template: ''
})
export class FundoFiltrosComponent implements OnInit {
  filtroForm: FormGroup;
  fundoFormValido = false;
  tipos = [
    { nome: 'Renda Fixa' },
    { nome: 'Multimercado' },
    { nome: 'Ações' },
    { nome: 'Previdência' }
  ];

  @Output() applyFilter = new EventEmitter<any>();
  @Output() clearFilter = new EventEmitter<void>();

  constructor(private fb: FormBuilder) {
    this.filtroForm = this.fb.group({
      codigo: [''],
      nome: [''],
      cnpj: [''],
      patrimonio: [''],
      codigoTipo: ['']
    });
  }

  ngOnInit(): void {
    this.filtroForm.valueChanges.subscribe(values => this.onFormChange(values));
  }

  onFormChange(values: any): void {
    const nome = values?.nome;
    const cnpj = values?.cnpj;
    const codigoTipo = values?.codigoTipo;
    const patrimonio = values?.patrimonio;
    this.fundoFormValido = !!(
      (nome && nome.toString().trim()) ||
      (cnpj && cnpj.toString().trim()) ||
      (patrimonio && patrimonio.toString().trim()) ||
      (codigoTipo !== null && codigoTipo !== undefined && codigoTipo !== '')
    );
  }

  filtrar(): void {
    this.applyFilter.emit(this.filtroForm.value);
  }

  limpar(): void {
    this.filtroForm.reset({
      codigo: '',
      nome: '',
      cnpj: '',
      patrimonio: '',
      codigoTipo: ''
    });
    this.clearFilter.emit();
    this.fundoFormValido = false;
  }
}

describe('FundoFiltrosComponent', () => {
  let component: FundoFiltrosComponent;
  let fixture: ComponentFixture<FundoFiltrosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [FundoFiltrosComponent],
      imports: [
        ReactiveFormsModule,
        NoopAnimationsModule,
        MatCardModule,
        MatFormFieldModule,
        MatInputModule,
        MatSelectModule,
        MatButtonModule
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(FundoFiltrosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize form with empty values', () => {
    expect(component.filtroForm.get('codigo')?.value).toBe('');
    expect(component.filtroForm.get('nome')?.value).toBe('');
    expect(component.filtroForm.get('cnpj')?.value).toBe('');
    expect(component.filtroForm.get('patrimonio')?.value).toBe('');
    expect(component.filtroForm.get('codigoTipo')?.value).toBe('');
  });

  it('should have 4 investment types', () => {
    expect(component.tipos.length).toBe(4);
    expect(component.tipos[0].nome).toBe('Renda Fixa');
    expect(component.tipos[1].nome).toBe('Multimercado');
    expect(component.tipos[2].nome).toBe('Ações');
    expect(component.tipos[3].nome).toBe('Previdência');
  });

  it('should set fundoFormValido to false when no filters are filled', () => {
    component.onFormChange({});
    expect(component.fundoFormValido).toBe(false);
  });

  it('should set fundoFormValido to true when nome is filled', () => {
    component.onFormChange({ nome: 'Test Fund' });
    expect(component.fundoFormValido).toBe(true);
  });

  it('should set fundoFormValido to true when cnpj is filled', () => {
    component.onFormChange({ cnpj: '12.345.678/0001-90' });
    expect(component.fundoFormValido).toBe(true);
  });

  it('should set fundoFormValido to true when codigoTipo is filled', () => {
    component.onFormChange({ codigoTipo: 1 });
    expect(component.fundoFormValido).toBe(true);
  });

  it('should emit applyFilter with form values when filtrar is called', () => {
    spyOn(component.applyFilter, 'emit');
    
    component.filtroForm.patchValue({
      codigo: '123',
      nome: 'Test Fund',
      cnpj: '12.345.678/0001-90',
      patrimonio: '1,500,000.50',
      codigoTipo: 1
    });
    
    component.filtrar();
    
    expect(component.applyFilter.emit).toHaveBeenCalledWith({
      codigo: '123',
      nome: 'Test Fund',
      cnpj: '12.345.678/0001-90',
      patrimonio: '1,500,000.50',
      codigoTipo: 1
    });
  });

  it('should emit clearFilter and reset form when limpar is called', () => {
    spyOn(component.clearFilter, 'emit');
    
    component.filtroForm.patchValue({
      codigo: '123',
      nome: 'Test',
      cnpj: '123',
      patrimonio: '1,000,000.00',
      codigoTipo: 1
    });
    
    component.limpar();
    
    expect(component.clearFilter.emit).toHaveBeenCalled();
    expect(component.filtroForm.get('codigo')?.value).toBe('');
    expect(component.filtroForm.get('nome')?.value).toBe('');
    expect(component.filtroForm.get('cnpj')?.value).toBe('');
    expect(component.filtroForm.get('patrimonio')?.value).toBe('');
    expect(component.filtroForm.get('codigoTipo')?.value).toBe('');
  });

  it('should emit clearFilter even when form is already empty', () => {
    spyOn(component.clearFilter, 'emit');
    component.limpar();
    expect(component.clearFilter.emit).toHaveBeenCalled();
  });
  
});