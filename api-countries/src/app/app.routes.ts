import { Routes } from '@angular/router';

import { Paises } from './pages/paises/paises';
import { Details } from './pages/details/details';
import { PaginaErro } from './pages/pagina-erro/pagina-erro';

export const routes: Routes = [

{
  path: '',
  redirectTo: 'paises',
  pathMatch: 'full'
},

{
  path: 'paises',
  component: Paises
},

{
  path: 'details/:name',
  component: Details
},

{
  path: '**',
  component: PaginaErro
}

];