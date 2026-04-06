import { Component, inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { FundoService } from '../../services/fundo.service';
import { Fundo } from '../../model/model';
import { MessageService } from 'primeng/api';

@Component({
  selector: 'app-fundo-modal',
  templateUrl: './fundo-modal.component.html',
  styleUrls: ['./fundo-modal.component.scss']
})
export class FundoModalComponent implements OnInit {

  #data = inject(MAT_DIALOG_DATA);
  #dialogRef = inject(MatDialogRef<FundoModalComponent>);
  #fundoService = inject(FundoService);
  #messageService = inject(MessageService);

  detail: string = '';
  fundoSelecionado = this.#data;
  tipos = [
    { codigo: 1, nome: 'Renda Fixa' },
    { codigo: 2, nome: 'Multimercado' },
    { codigo: 3, nome: 'Ações' },
    { codigo: 4, nome: 'Previdência' }
  ];

  fundoFormValido = false;  
  #formDoForm?: Fundo;

  ngOnInit() {}

  get isEdicao(): boolean {
    return !!this.#data;
  }

 onFormChange(fundo?: Fundo) {
  this.#formDoForm = fundo;
  this.fundoFormValido = !!fundo?.nome && !!fundo?.cnpj && !!fundo?.codigoTipo;
}

 salvar() {
  if (!this.#formDoForm) return;

  const fundo = this.#formDoForm;

  const tipoSelecionado = this.tipos.find(t => t.codigo === fundo.codigoTipo);
  fundo.nomeTipo = tipoSelecionado?.nome || '';

 if (this.isEdicao) {
    this.#editarFundo(fundo);
  } else {
    this.#criarFundo(fundo);
  }
  this.#messageService.add({ severity: 'success', summary: 'Sucesso', detail: this.detail });
}

#editarFundo(fundo: Fundo) {
  this.#fundoService.update(fundo.codigo!, fundo).subscribe({
    next: () => {
      this.detail = 'Fundo editado com sucesso!';
      this.#dialogRef.close(fundo);
    },
    error: () => {
      this.#messageService.add({ severity: 'error', summary: 'Erro', detail: 'Erro ao editar o fundo.' });
    }
  });
}

#criarFundo(fundo: Fundo) {
  this.#fundoService.create(fundo).subscribe({
    next: () => {
      this.detail = 'Fundo incluído com sucesso!';
      this.#dialogRef.close(fundo);
    },
    error: () => {
      this.#messageService.add({ severity: 'error', summary: 'Erro', detail: 'Erro ao incluir o fundo.' });
    }
  });
}
}