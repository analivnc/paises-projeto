import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { CountriesService } from '../../services/countries';

@Component({
  selector: 'app-paises',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './paises.html'
})
export class Paises {

  nomePais = '';
  paises: any[] = [];

  constructor(private service: CountriesService) {}

  buscar(){
    if (!this.nomePais) return;

    this.service.buscarPais(this.nomePais).subscribe({
      next: (res:any) => {
        this.paises = res;
      },
      error: (err) => {
        console.log("Erro API:", err);
        this.paises = [];
      }
    });
  }

}