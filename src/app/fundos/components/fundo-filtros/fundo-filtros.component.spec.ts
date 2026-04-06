import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FundoFiltrosComponent } from './fundo-filtros.component';

describe('FundoFiltrosComponent', () => {
  let component: FundoFiltrosComponent;
  let fixture: ComponentFixture<FundoFiltrosComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FundoFiltrosComponent]
    });
    fixture = TestBed.createComponent(FundoFiltrosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
