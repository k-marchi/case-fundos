import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { FundoService } from './fundo.service';
import { Fundo } from '../model/model';

describe('FundoService', () => {
  let service: FundoService;
  let httpMock: HttpTestingController;

  const mockFundos: Fundo[] = [
    { codigo: '1', nome: 'Fund A', cnpj: '123', codigoTipo: 1 },
    { codigo: '2', nome: 'Fund B', cnpj: '456', codigoTipo: 2 }
  ] as any;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [FundoService]
    });

    service = TestBed.inject(FundoService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should load initial data and populate observable', () => {
    service.loadInicial().subscribe();

    const req = httpMock.expectOne('assets/fundos.json');
    req.flush(mockFundos);

    service.getAll().subscribe(list => {
      expect(list).toEqual(mockFundos);
    });
  });

  it('should create a new fund', () => {
    const newFund: Fundo = {
      codigo: '3',
      nome: 'Fund C',
      cnpj: '789',
      codigoTipo: 3
    } as any;

    service.create(newFund).subscribe(res => {
      expect(res).toEqual(newFund);
    });

    service.getAll().subscribe(list => {
      expect(list).toContain(newFund);
    });
  });

  it('should update an existing fund', () => {
    const initial: Fundo = {
      codigo: '1',
      nome: 'Fund A',
      cnpj: '123',
      codigoTipo: 1
    } as any;

    service.create(initial).subscribe();

    service.update('1', { nome: 'Updated' } as Fundo).subscribe(res => {
      expect(res?.nome).toBe('Updated');
    });

    service.getAll().subscribe(list => {
      expect(list[0].nome).toBe('Updated');
    });
  });

  it('should return undefined when updating non-existing fund', () => {
    service.update('999', { nome: 'X' } as Fundo).subscribe(res => {
      expect(res).toBeUndefined();
    });
  });

  it('should delete a fund', () => {
    const fund: Fundo = {
      codigo: '1',
      nome: 'Fund A',
      cnpj: '123',
      codigoTipo: 1
    } as any;

    service.create(fund).subscribe();

    service.delete('1').subscribe();

    service.getAll().subscribe(list => {
      expect(list.length).toBe(0);
    });
  });
});