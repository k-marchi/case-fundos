import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FundoListComponent } from './fundo-list.component';
import { FundoService } from '../../services/fundo.service';
import { MatDialog } from '@angular/material/dialog';
import { MessageService } from 'primeng/api';
import { of, throwError } from 'rxjs';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { MatTableModule } from '@angular/material/table';

describe('FundoListComponent', () => {
  let component: FundoListComponent;
  let fixture: ComponentFixture<FundoListComponent>;
  let fundoService: jasmine.SpyObj<FundoService>;
  let dialog: jasmine.SpyObj<MatDialog>;
  let messageService: jasmine.SpyObj<MessageService>;

const mockFundos = [
  { codigo: '1', nome: 'Fund A', cnpj: '123', patrimonio: 1000000.00, codigoTipo: 1 },
  { codigo: '2', nome: 'Fund B', cnpj: '456', patrimonio: 2000000.00, codigoTipo: 2 }
] as any;

  beforeEach(async () => {
    fundoService = jasmine.createSpyObj('FundoService', ['loadInicial', 'getAll', 'delete']);
    dialog = jasmine.createSpyObj('MatDialog', ['open']);
    messageService = jasmine.createSpyObj('MessageService', ['add']);

    await TestBed.configureTestingModule({
      declarations: [FundoListComponent],
      imports: [
        MatTableModule
      ],
      providers: [
        { provide: FundoService, useValue: fundoService },
        { provide: MatDialog, useValue: dialog },
        { provide: MessageService, useValue: messageService }
      ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA]
    }).compileComponents();

    fixture = TestBed.createComponent(FundoListComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load data on init', () => {
    fundoService.loadInicial.and.returnValue(of([]));
    fundoService.getAll.and.returnValue(of(mockFundos));

    fixture.detectChanges();

    expect(component.loading).toBeFalse();
    expect(component.dataSource.data).toEqual(mockFundos);
  });

  it('should open modal on create', () => {
    dialog.open.and.returnValue({
      afterClosed: () => of(true)
    } as any);

    component.abrirModal();

    expect(dialog.open).toHaveBeenCalled();
  });

  it('should open modal with data on edit', () => {
    dialog.open.and.returnValue({
      afterClosed: () => of(true)
    } as any);

    component.editar(mockFundos[0]);

    expect(dialog.open).toHaveBeenCalled();
  });

  it('should call delete when confirmed', () => {
    dialog.open.and.returnValue({
      afterClosed: () => of(true)
    } as any);

    fundoService.delete.and.returnValue(of(void 0));

    component.excluir('1');

    expect(fundoService.delete).toHaveBeenCalledWith('1');
  });

  it('should not call delete when not confirmed', () => {
    dialog.open.and.returnValue({
      afterClosed: () => of(false)
    } as any);

    component.excluir('1');

    expect(fundoService.delete).not.toHaveBeenCalled();
  });

  it('should show success message on delete success', () => {
    dialog.open.and.returnValue({
      afterClosed: () => of(true)
    } as any);

    fundoService.delete.and.returnValue(of(void 0));

    component.excluir('1');

    expect(messageService.add).toHaveBeenCalledWith(jasmine.objectContaining({
      severity: 'success'
    }));
  });

  it('should show error message on delete error', () => {
    dialog.open.and.returnValue({
      afterClosed: () => of(true)
    } as any);

    fundoService.delete.and.returnValue(throwError(() => new Error()));

    component.excluir('1');

    expect(messageService.add).toHaveBeenCalledWith(jasmine.objectContaining({
      severity: 'error'
    }));
  });

  it('should apply filter', () => {
    component.dataSource.data = mockFundos;

    component.onApplyFilter({ nome: 'Fund A' });

    expect(component.dataSource.filteredData.length).toBe(1);
  });

  it('should clear filter', () => {
    component.dataSource.filter = 'test';

    component.onClearFilter();

    expect(component.dataSource.filter).toBe('');
  });
});