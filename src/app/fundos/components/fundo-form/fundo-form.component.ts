import { Component, EventEmitter, Input, OnInit, Output, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Fundo } from '../../model/model';

@Component({
  selector: 'app-fundo-form',
  templateUrl: './fundo-form.component.html',
  styleUrls: ['./fundo-form.component.scss']
})
export class FundoFormComponent implements OnInit {

  #fb = inject(FormBuilder);

  @Input() formGroup?: FormGroup;
  @Input() fundo?: Fundo; 
  @Input() tipos: { codigo: number; nome: string }[] = [
    { codigo: 1, nome: 'Renda Fixa' },
    { codigo: 2, nome: 'Multimercado' },
    { codigo: 3, nome: 'Ações' },
    { codigo: 4, nome: 'Previdência' }
  ];
  @Input() editarCodigo = true;

  @Output() formSubmit = new EventEmitter<Fundo>(); 
  @Output() formChange = new EventEmitter<Fundo>(); 
  @Output() filter = new EventEmitter<Fundo>();     
  @Output() clear = new EventEmitter<void>();       

  form!: FormGroup;

  ngOnInit() {

  if (this.formGroup) {
    this.form = this.formGroup;
  } else {
       this.form = this.#fb.group({
      codigo: [{ value: this.fundo?.codigo || '', disabled: !this.editarCodigo }, Validators.required],
      nome: [this.fundo?.nome || '', Validators.required],
      cnpj: [this.fundo?.cnpj || '', Validators.required],
      codigoTipo: [this.fundo?.codigoTipo || '', Validators.required],
      patrimonio: [this.fundo?.patrimonio || '', Validators.required]
    });
  }
    this.emitFormChange();

    this.form.valueChanges.subscribe(() => this.emitFormChange());
  }

  emitFormChange() {
  const fundoAtual: Fundo = { ...this.fundo, ...this.form.getRawValue() };
  this.formChange.emit(fundoAtual);
}

  submit() {
    if (this.form.valid) {
      const fundoAtual: Fundo = { ...this.fundo, ...this.form.getRawValue() };
      this.formSubmit.emit(fundoAtual);
    }
  }

  applyFilter() {
    const filtro: Fundo = { ...this.fundo, ...this.form.getRawValue() };
    this.filter.emit(filtro);
  }

  clearFilter() {
    this.form.reset({ codigo: '', nome: '', cnpj: '', codigoTipo: '', patrimonio: '' });
    this.clear.emit();
  }
}