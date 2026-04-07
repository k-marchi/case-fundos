import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { FundoFormComponent } from './fundo-form.component';

describe('FundoFormComponent', () => {
  let component: FundoFormComponent;
  let fixture: ComponentFixture<FundoFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [FundoFormComponent],
      imports: [
        ReactiveFormsModule,
        NoopAnimationsModule,
        MatSelectModule,   
        MatInputModule,     
        MatFormFieldModule 
      ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA]
    }).compileComponents();

    fixture = TestBed.createComponent(FundoFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should create form with default empty values', () => {
    expect(component.form.get('codigo')?.value).toBe('');
    expect(component.form.get('nome')?.value).toBe('');
    expect(component.form.get('cnpj')?.value).toBe('');
    expect(component.form.get('patrimonio')?.value).toBe('');
    expect(component.form.get('codigoTipo')?.value).toBe('');
  });

  it('should have required validator on nome field', () => {
    const control = component.form.get('nome');
    control?.setValue('');
    expect(control?.valid).toBe(false);
    
    control?.setValue('Valid Name');
    expect(control?.valid).toBe(true);
  });

  it('should emit formSubmit when form is valid and submit is called', () => {
    spyOn(component.formSubmit, 'emit');
    
    component.form.patchValue({
      codigo: '123',
      nome: 'Test Fund',
      cnpj: '12.345.678/0001-90',
      patrimonio: '1,000,000.00',
      codigoTipo: 1
    });
    
    component.submit();
    
    expect(component.formSubmit.emit).toHaveBeenCalled();
  });

  it('should not emit formSubmit when form is invalid', () => {
    spyOn(component.formSubmit, 'emit');
    
    component.form.get('nome')?.setValue('');
    component.submit();
    
    expect(component.formSubmit.emit).not.toHaveBeenCalled();
  });

  it('should emit clear event when clearFilter is called', () => {
    spyOn(component.clear, 'emit');
    component.clearFilter();
    expect(component.clear.emit).toHaveBeenCalled();
  });

  it('should reset form when clearFilter is called', () => {
    component.form.patchValue({
      codigo: '123',
      nome: 'Test',
      cnpj: '456',
      patrimonio: '1,000,000.00',
      codigoTipo: 2
    });
    
    component.clearFilter();
    
    expect(component.form.get('codigo')?.value).toBe('');
    expect(component.form.get('nome')?.value).toBe('');
    expect(component.form.get('cnpj')?.value).toBe('');
    expect(component.form.get('patrimonio')?.value).toBe('');
    expect(component.form.get('codigoTipo')?.value).toBe('');
  });

  it('should emit filter when applyFilter is called', () => {
    spyOn(component.filter, 'emit');
    component.applyFilter();
    expect(component.filter.emit).toHaveBeenCalled();
  });

  it('should have 4 investment types by default', () => {
    expect(component.tipos.length).toBe(4);
    expect(component.tipos[0].nome).toBe('Renda Fixa');
  });
});