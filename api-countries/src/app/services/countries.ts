import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class CountriesService {

  url = "https://restcountries.com/v3.1/name/";

  constructor(private http: HttpClient) {}

  buscarPais(nome: string){
    return this.http.get(this.url + nome);
  }

}