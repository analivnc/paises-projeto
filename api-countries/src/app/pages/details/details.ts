import { Component } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { CountriesService } from '../../services/countries';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-details',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './details.html',
})
export class Details {

  pais: any;

  constructor(
    private route: ActivatedRoute,
    private service: CountriesService
  ) {}

  ngOnInit(){

  this.route.paramMap.subscribe(params => {

    const nome = params.get('name');

    this.pais = null; 
    if(nome){
      this.service.buscarPais(nome).subscribe((res:any[]) => {
        this.pais = res[0];
      });
    }

  });

  }
}