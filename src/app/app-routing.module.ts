import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AboutComponent } from './about/about.component';
import { HomeComponent } from './home/home.component';
import { LoginComponent } from './login/login.component';
import { ListeContactComponent } from './liste-contact/liste-contact.component';
import { RegisterComponent } from './register/register.component';
import { ProduitComponent } from './produit/produit.component';
import { MesReservationsComponent } from './mes-reservations/mes-reservations.component';
import { AuthGuard } from './service/Auth.service';


  const routes: Routes = [
    {path:"about",component:AboutComponent } ,
    {path:"",component:HomeComponent },
    {path:"contact",component:ListeContactComponent },
    {path:"login",component:LoginComponent },
    {path:"register",component:RegisterComponent},
    {path:"produit",component:ProduitComponent},
    {path:"mesreservations",component:MesReservationsComponent ,canActivate:[AuthGuard]}
  ]
    
  
  
  @NgModule({
    imports: [RouterModule.forRoot(routes)],
    exports: [RouterModule]
  })
  export class AppRoutingModule { }
  


