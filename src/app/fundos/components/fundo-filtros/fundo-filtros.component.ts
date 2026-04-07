import { Component, EventEmitter, Output, inject } from '@angular/core';
import { Fundo } from '../../model/model';
import { FormBuilder, FormGroup } from '@angular/forms';


@Component({
  selector: 'app-fundo-filtros',
  templateUrl: './fundo-filtros.component.html',
  styleUrls: ['./fundo-filtros.component.scss']
})

export class FundoFiltrosComponent {
  #fb = inject(FormBuilder);

  tipos = [
    { codigo: 1, nome: 'Renda Fixa' },
    { codigo: 2, nome: 'Multimercado' },
    { codigo: 3, nome: 'Ações' },
    { codigo: 4, nome: 'Previdência' }
  ];

  filtroForm: FormGroup = this.#fb.group({
    codigo: [''],
    nome: [''],
    cnpj: [''],
    patrimonio: [''],
    codigoTipo: ['']
  });

  @Output() applyFilter = new EventEmitter<Partial<Fundo>>();
  @Output() clearFilter = new EventEmitter<void>();

  fundoFormValido = false;

  filtrar() {
    const filtro = { ...this.filtroForm.value };

    if (filtro.patrimonio) {
      filtro.patrimonio = this.normalizePatrimonio(filtro.patrimonio);
    }

    this.applyFilter.emit(filtro);
  }

  normalizePatrimonio(value: string | number): number {
    if (typeof value === 'number') return value;

    let cleaned = value.replace(/[^0-9.,]/g, '');

    cleaned = cleaned.replace(/,/g, '');

    return parseFloat(cleaned) || 0;
  }

  onFormChange(fundo?: Fundo) {
    this.fundoFormValido =
      !!fundo?.nome ||
      !!fundo?.cnpj ||
      !!fundo?.codigoTipo ||
      !!fundo?.patrimonio ||
      !!fundo?.codigo;
  }

  limpar() {
    this.filtroForm.reset();
    this.clearFilter.emit();
  }
}