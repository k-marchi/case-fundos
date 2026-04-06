import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { HttpClientModule } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { FundoListComponent } from './fundos/components/fundo-list/fundo-list.component';
import {MatFormFieldModule} from '@angular/material/form-field';
import { MatTableModule } from '@angular/material/table';
import {MatCardModule} from '@angular/material/card';
import { MatSelectModule } from '@angular/material/select';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';
import { MatPaginatorModule } from '@angular/material/paginator';
import { ReactiveFormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { FormsModule } from '@angular/forms';
import { MatOptionModule } from '@angular/material/core';
import { FundoModalComponent } from './fundos/components/fundo-modal/fundo-modal.component';
import { MatDialogModule } from '@angular/material/dialog';
import { NgxMaskDirective, provideNgxMask } from 'ngx-mask';
import { ToastModule } from 'primeng/toast';
import { FundoFormComponent } from './fundos/components/fundo-form/fundo-form.component';
import { FundoFiltrosComponent } from './fundos/components/fundo-filtros/fundo-filtros.component';
import { MessageService } from 'primeng/api';
import { ConfirmDialogComponent } from './fundos/components/confirm-dialog/confirm-dialog.component';

@NgModule({
  declarations: [
    AppComponent,
    FundoListComponent,
    FundoModalComponent,
    FundoFormComponent,
    FundoFiltrosComponent,
    ConfirmDialogComponent
  ],
  imports: [
    HttpClientModule,
    BrowserModule,
    AppRoutingModule,
    MatFormFieldModule,
    MatCardModule,
    MatSelectModule,
    MatProgressSpinnerModule,
    MatPaginatorModule,
    MatTableModule,
    MatInputModule,
    MatButtonModule,
    MatDialogModule,
    MatOptionModule,
    ReactiveFormsModule,
    BrowserAnimationsModule,
    FormsModule,
    ToastModule,
    NgxMaskDirective
  ],
  providers: [
    provideNgxMask(),
    MessageService
  ],
  bootstrap: [AppComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AppModule { }
