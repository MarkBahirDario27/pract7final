import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Inicio } from './inicio/inicio'; 
import { Contacto } from './contacto/contacto';

export const routes: Routes = [
  { path: '', component: Inicio }, 
  { path: 'contacto', component: Contacto }, 
  { path: '**', redirectTo: '' } 
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }