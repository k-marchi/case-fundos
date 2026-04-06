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
    codigoTipo: ['']
  });

  @Output() applyFilter = new EventEmitter<Partial<Fundo>>();
  @Output() clearFilter = new EventEmitter<void>();

  fundoFormValido = false;

  onFormChange(fundo?: Fundo) {
    console.log(fundo, !!fundo?.nome || !!fundo?.cnpj || !!fundo?.codigoTipo  )
    this.fundoFormValido = !!fundo?.nome || !!fundo?.cnpj || !!fundo?.codigoTipo;
  }

  filtrar() {
    this.applyFilter.emit(this.filtroForm.value);
  }

  limpar() {
    this.filtroForm.reset();
    this.clearFilter.emit();
  }
}