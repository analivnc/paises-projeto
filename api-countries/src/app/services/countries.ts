import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CountriesService {

  constructor(private http: HttpClient) {}

  buscarPais(nome: string){
  return this.http.get<any[]>(
    `https://restcountries.com/v3.1/name/${nome}?fields=name,capital,population,region,subregion,flags`
  );
}

}