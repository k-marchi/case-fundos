import { Component, OnInit, ViewChild, inject } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { MatDialog } from '@angular/material/dialog';
import { FundoModalComponent } from '../fundo-modal/fundo-modal.component';
import { FundoService } from '../../services/fundo.service';
import { Fundo } from '../../model/model';
import { MessageService } from 'primeng/api';
import { ConfirmDialogComponent } from '../confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-fundo-list',
  templateUrl: './fundo-list.component.html',
  styleUrls: ['./fundo-list.component.scss']
})
export class FundoListComponent implements OnInit {
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  displayedColumns: string[] = ['codigo', 'nome', 'cnpj', 'nomeTipo', 'patrimonio', 'acoes'];
  dataSource = new MatTableDataSource<Fundo>();

  loading = false; 

  #fundoService = inject(FundoService);
  #dialog = inject(MatDialog);
  #messageService = inject(MessageService);

  ngOnInit(): void {
    this.loading = true; 
    this.#fundoService.loadInicial().subscribe(() => {
      this.loading = false; 
    });
    this.#fundoService.getAll().subscribe(fundos => this.dataSource.data = fundos);
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }

  abrirModal(): void {
    const dialogRef = this.#dialog.open(FundoModalComponent, { 
      width: '500px',
      panelClass: 'fundo-modal-panel',
    });
    dialogRef.afterClosed().subscribe();
  }

  editar(fundo: Fundo): void {
    const dialogRef = this.#dialog.open(FundoModalComponent, {
      width: '500px',
      panelClass: 'fundo-modal-panel',
      data: fundo
    });
    dialogRef.afterClosed().subscribe();
  }

excluir(codigo: string) {
    const dialogRef = this.#dialog.open(ConfirmDialogComponent, {
    width: '350px',
    data: {
      mensagem: 'Tem certeza que deseja excluir este fundo?'
    }
  });

  dialogRef.afterClosed().subscribe(confirmado => {
    if (confirmado) {
      this.#confirmarExclusao(codigo);
    }
  });
}

  #confirmarExclusao(codigo: string) {
      this.#fundoService.delete(codigo).subscribe({
    next: () => {
      this.#messageService.add({ severity: 'success', summary: 'Sucesso', detail: 'Fundo excluído com sucesso!' });
    },
    error: () => {
      this.#messageService.add({ severity: 'error', summary: 'Erro', detail: 'Erro ao excluir o fundo.' });
    }
  });
  }

   onApplyFilter(filtro: Partial<Fundo>) {
    this.dataSource.filterPredicate = (data: Fundo, filter: string) => {
      const f = JSON.parse(filter);
      return (!f.codigo || data.codigo.toString().includes(f.codigo.toString()))
          && (!f.nome || data.nome.toLowerCase().includes(f.nome.toLowerCase()))
          && (!f.cnpj || data.cnpj.includes(f.cnpj))
          && (!f.patrimonio || data.patrimonio === f.patrimonio)
          && (!f.codigoTipo || data.codigoTipo === f.codigoTipo);
    };

    this.dataSource.filter = JSON.stringify(filtro); 
  }

  onClearFilter() {
    this.dataSource.filter = ''; 
  }
}