import { Component } from '@angular/core';
import { CrudService } from '../service/crud.service';
import { Produit } from '../Entites/Produit.Entites';
@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  ListProduit:Produit[]
  constructor(private service:CrudService){}
  
    ngOnInit(): void {//
      this.service.getProduit().subscribe(produit => {
        this.ListProduit = produit
      })
    }

}
