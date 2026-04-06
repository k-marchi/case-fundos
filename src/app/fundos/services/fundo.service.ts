import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, of, tap } from 'rxjs';
import { Fundo } from '../model/model';

@Injectable({
  providedIn: 'root'
})
export class FundoService {

  #api = 'assets/fundos.json';

  #fundosSubject = new BehaviorSubject<Fundo[]>([]);
  fundos$ = this.#fundosSubject.asObservable();

  constructor(private http: HttpClient) {}

  loadInicial(): Observable<Fundo[]> {
    return this.http.get<Fundo[]>(this.#api).pipe(
      tap(lista => this.#fundosSubject.next(lista))
    );
  }

  getAll(): Observable<Fundo[]> {
    return this.fundos$;
  }

  create(fundo: Fundo): Observable<Fundo> {
    const lista = [...this.#fundosSubject.value, fundo];
    this.#fundosSubject.next(lista); 
    return of(fundo);
  }

  update(codigo: string, fundo: Fundo): Observable<Fundo | undefined> {
    let updated: Fundo | undefined;
    const lista = this.#fundosSubject.value.map(f => {
      if (f.codigo === codigo) {
        updated = { ...f, ...fundo };
        return updated;
      }
      return f;
    });
    this.#fundosSubject.next(lista); 
    return of(updated);
  }

  delete(codigo: string): Observable<void> {
    const lista = this.#fundosSubject.value.filter(f => f.codigo !== codigo);
    this.#fundosSubject.next(lista);
    return of(void 0);
  }
}