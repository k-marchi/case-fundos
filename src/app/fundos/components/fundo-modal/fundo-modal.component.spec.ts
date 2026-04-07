import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MessageService } from 'primeng/api';
import { of, throwError } from 'rxjs';
import { FundoModalComponent } from './fundo-modal.component';
import { FundoService } from '../../services/fundo.service';
import { Fundo } from '../../model/model';

describe('FundoModalComponent', () => {
  let component: FundoModalComponent;
  let fixture: ComponentFixture<FundoModalComponent>;
  let mockFundoService: jasmine.SpyObj<FundoService>;
  let mockDialogRef: jasmine.SpyObj<MatDialogRef<FundoModalComponent>>;
  let mockMessageService: jasmine.SpyObj<MessageService>;

  const mockFundoData: Fundo = {
    codigo: '1',
    nome: 'Fundo Teste',
    cnpj: '12.345.678/0001-90',
    codigoTipo: 1,
    nomeTipo: 'Renda Fixa'
  };

  beforeEach(async () => {
    mockFundoService = jasmine.createSpyObj('FundoService', ['create', 'update']);
    mockDialogRef = jasmine.createSpyObj('MatDialogRef', ['close']);
    mockMessageService = jasmine.createSpyObj('MessageService', ['add']);

    mockFundoService.create.and.returnValue(of(mockFundoData));
    mockFundoService.update.and.returnValue(of(mockFundoData));

    await TestBed.configureTestingModule({
      declarations: [FundoModalComponent],
      providers: [
        { provide: MAT_DIALOG_DATA, useValue: null },
        { provide: MatDialogRef, useValue: mockDialogRef },
        { provide: FundoService, useValue: mockFundoService },
        { provide: MessageService, useValue: mockMessageService }
      ],
      schemas: [NO_ERRORS_SCHEMA]
    }).compileComponents();

    fixture = TestBed.createComponent(FundoModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('Initialization', () => {
    it('should initialize with null data when no data provided', () => {
      expect(component.fundoSelecionado).toBeNull();
      expect(component.isEdicao).toBe(false);
    });

    it('should initialize with fundo data when data is provided', () => {
      TestBed.resetTestingModule();
      TestBed.configureTestingModule({
        declarations: [FundoModalComponent],
        providers: [
          { provide: MAT_DIALOG_DATA, useValue: mockFundoData },
          { provide: MatDialogRef, useValue: mockDialogRef },
          { provide: FundoService, useValue: mockFundoService },
          { provide: MessageService, useValue: mockMessageService }
        ],
        schemas: [NO_ERRORS_SCHEMA]
      }).compileComponents();

      fixture = TestBed.createComponent(FundoModalComponent);
      component = fixture.componentInstance;
      fixture.detectChanges();

      expect(component.fundoSelecionado).toEqual(mockFundoData);
      expect(component.isEdicao).toBe(true);
    });
  });

  describe('Tipos array', () => {
    it('should have 4 investment types', () => {
      expect(component.tipos.length).toBe(4);
      expect(component.tipos[0]).toEqual({ codigo: 1, nome: 'Renda Fixa' });
      expect(component.tipos[1]).toEqual({ codigo: 2, nome: 'Multimercado' });
      expect(component.tipos[2]).toEqual({ codigo: 3, nome: 'Ações' });
      expect(component.tipos[3]).toEqual({ codigo: 4, nome: 'Previdência' });
    });
  });

  describe('isEdicao getter', () => {
    it('should return false when no data is provided', () => {
      expect(component.isEdicao).toBe(false);
    });

    it('should return true when data is provided', () => {
      TestBed.resetTestingModule();
      TestBed.configureTestingModule({
        declarations: [FundoModalComponent],
        providers: [
          { provide: MAT_DIALOG_DATA, useValue: mockFundoData },
          { provide: MatDialogRef, useValue: mockDialogRef },
          { provide: FundoService, useValue: mockFundoService },
          { provide: MessageService, useValue: mockMessageService }
        ],
        schemas: [NO_ERRORS_SCHEMA]
      }).compileComponents();

      fixture = TestBed.createComponent(FundoModalComponent);
      component = fixture.componentInstance;
      fixture.detectChanges();

      expect(component.isEdicao).toBe(true);
    });
  });

  describe('onFormChange', () => {
    it('should set fundoFormValido to false when form is invalid', () => {
      const invalidFundo = { codigo: '', nome: '', cnpj: '', codigoTipo: 0 } as Fundo;
      component.onFormChange(invalidFundo);
      
      expect(component.fundoFormValido).toBe(false);
    });

    it('should set fundoFormValido to true when all required fields are filled', () => {
      const validFundo = {
        codigo: '',
        nome: 'Teste',
        cnpj: '12.345.678/0001-90',
        codigoTipo: 1
      } as Fundo;
      
      component.onFormChange(validFundo);
      
      expect(component.fundoFormValido).toBe(true);
    });

    it('should set fundoFormValido to false when nome is missing', () => {
      const fundo = { codigo: '', nome: '', cnpj: '12.345.678/0001-90', codigoTipo: 1 } as Fundo;
      component.onFormChange(fundo);
      
      expect(component.fundoFormValido).toBe(false);
    });

    it('should set fundoFormValido to false when cnpj is missing', () => {
      const fundo = { codigo: '', nome: 'Teste', cnpj: '', codigoTipo: 1 } as Fundo;
      component.onFormChange(fundo);
      
      expect(component.fundoFormValido).toBe(false);
    });

    it('should set fundoFormValido to false when codigoTipo is missing', () => {
      const fundo = { codigo: '', nome: 'Teste', cnpj: '12.345.678/0001-90', codigoTipo: 0 };
      component.onFormChange(fundo);
      
      expect(component.fundoFormValido).toBe(false);
    });
  });

  describe('salvar - Create mode', () => {
 

   it('should not save when form is invalid', () => {
  component.fundoFormValido = false;

  component.salvar();

  expect(mockFundoService.create).not.toHaveBeenCalled();
  expect(mockDialogRef.close).not.toHaveBeenCalled();
});
    it('should create new fundo when form is valid', () => {
      const validFundo = {
        codigo: '',
        nome: 'Novo Fundo',
        cnpj: '12.345.678/0001-90',
        codigoTipo: 1
      } as Fundo;
      
      component.onFormChange(validFundo);
      component.salvar();
      
      expect(mockFundoService.create).toHaveBeenCalledWith(validFundo);
    });

    it('should set nomeTipo correctly when creating fundo', () => {
      const validFundo = {
        codigo: '',
        nome: 'Novo Fundo',
        cnpj: '12.345.678/0001-90',
        codigoTipo: 1
      } as Fundo;
      
      component.onFormChange(validFundo);
      component.salvar();
      
      const chamada = mockFundoService.create.calls.mostRecent();
      const fundoEnviado = chamada.args[0];
      expect(fundoEnviado.nomeTipo).toBe('Renda Fixa');
    });

    it('should close dialog with created fundo on success', () => {
      const validFundo = {
        codigo: '',
        nome: 'Novo Fundo',
        cnpj: '12.345.678/0001-90',
        codigoTipo: 1
      } as Fundo;
      
      mockFundoService.create.and.returnValue(of(validFundo));
      component.onFormChange(validFundo);
      component.salvar();
      
      expect(mockDialogRef.close).toHaveBeenCalledWith(validFundo);
    });

    it('should show success message on create success', () => {
      const validFundo = {
        codigo: '',
        nome: 'Novo Fundo',
        cnpj: '12.345.678/0001-90',
        codigoTipo: 1
      } as Fundo;
       
      component.onFormChange(validFundo);
      component.salvar();
      
      expect(mockMessageService.add).toHaveBeenCalledWith({
        severity: 'success',
        summary: 'Sucesso',
        detail: 'Fundo incluído com sucesso!'
      });
    });

    it('should show error message on create failure', () => {
      const validFundo = {
        codigo: '',
        codigoTipo: 1
      } as Fundo;
      
      mockFundoService.create.and.returnValue(throwError(() => new Error('Erro')));
      component.onFormChange(validFundo);
      component.salvar();
      
      expect(mockMessageService.add).toHaveBeenCalledWith({
        severity: 'error',
        summary: 'Erro',
        detail: 'Erro ao incluir o fundo.'
      });
    });
  });

  describe('salvar - Edit mode', () => {
    beforeEach(() => {
      TestBed.resetTestingModule();
      TestBed.configureTestingModule({
        declarations: [FundoModalComponent],
        providers: [
          { provide: MAT_DIALOG_DATA, useValue: mockFundoData },
          { provide: MatDialogRef, useValue: mockDialogRef },
          { provide: FundoService, useValue: mockFundoService },
          { provide: MessageService, useValue: mockMessageService }
        ],
        schemas: [NO_ERRORS_SCHEMA]
      }).compileComponents();

      fixture = TestBed.createComponent(FundoModalComponent);
      component = fixture.componentInstance;
      fixture.detectChanges();
    });

    it('should update existing fundo when form is valid', () => {
      const updatedFundo = {
        codigo: '1',
        nome: 'Fundo Atualizado',
        cnpj: '12.345.678/0001-90',
        codigoTipo: 2
      } as Fundo;
      
      component.onFormChange(updatedFundo);
      component.salvar();
      
      expect(mockFundoService.update).toHaveBeenCalledWith('1', updatedFundo);
    });

    it('should set nomeTipo correctly when updating fundo', () => {
      const updatedFundo = {
        codigo: '1',
        nome: 'Fundo Atualizado',
        cnpj: '12.345.678/0001-90',
        codigoTipo: 2
      } as Fundo;
      
      component.onFormChange(updatedFundo);
      component.salvar();
      
      const chamada = mockFundoService.update.calls.mostRecent();
      const fundoEnviado = chamada.args[1];
      expect(fundoEnviado.nomeTipo).toBe('Multimercado');
    });

    it('should close dialog with updated fundo on success', () => {
      const updatedFundo = {
        codigo: '1',
        nome: 'Fundo Atualizado',
        cnpj: '12.345.678/0001-90',
        codigoTipo: 2
      } as Fundo;
      
      mockFundoService.update.and.returnValue(of(updatedFundo));
      component.onFormChange(updatedFundo);
      component.salvar();
      
      expect(mockDialogRef.close).toHaveBeenCalledWith(updatedFundo);
    });

    it('should show success message on update success', () => {
      const updatedFundo = {
        codigo: '1',
        nome: 'Fundo Atualizado',
        cnpj: '12.345.678/0001-90',
        codigoTipo: 2
      } as Fundo;
      
      component.onFormChange(updatedFundo);
      component.salvar();
      
      expect(mockMessageService.add).toHaveBeenCalledWith({
        severity: 'success',
        summary: 'Sucesso',
        detail: 'Fundo editado com sucesso!'
      });
    });

    it('should show error message on update failure', () => {
      const updatedFundo = {
        codigo: '1',
        nome: 'Fundo Atualizado',
        cnpj: '12.345.678/0001-90',
        codigoTipo: 2
      } as Fundo;
      
      mockFundoService.update.and.returnValue(throwError(() => new Error('Erro')));
      component.onFormChange(updatedFundo);
      component.salvar();
      
      expect(mockMessageService.add).toHaveBeenCalledWith({
        severity: 'error',
        summary: 'Erro',
        detail: 'Erro ao editar o fundo.'
      });
    });
  });

  describe('salvar - Edge cases', () => {
    it('should not save when #formDoForm is undefined', () => {
      (component as any)['#formDoForm'] = undefined;
      component.salvar();
      
      expect(mockFundoService.create).not.toHaveBeenCalled();
      expect(mockFundoService.update).not.toHaveBeenCalled();
    });

    it('should handle codigoTipo not found in tipos array', () => {
      const validFundo = {
        nome: 'Novo Fundo',
        cnpj: '12.345.678/0001-90',
        codigoTipo: 999
      } as Fundo;
      
      component.onFormChange(validFundo);
      component.salvar();
      
      const chamada = mockFundoService.create.calls.mostRecent();
      const fundoEnviado = chamada.args[0];
      expect(fundoEnviado.nomeTipo).toBe('');
    });
  });
});