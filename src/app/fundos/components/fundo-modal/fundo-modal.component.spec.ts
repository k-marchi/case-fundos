import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FundoModalComponent } from './fundo-modal.component';

describe('FundoModalComponent', () => {
  let component: FundoModalComponent;
  let fixture: ComponentFixture<FundoModalComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FundoModalComponent]
    });
    fixture = TestBed.createComponent(FundoModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
