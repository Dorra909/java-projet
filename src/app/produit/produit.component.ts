import { Component } from '@angular/core';
import { CrudService } from '../service/crud.service';
import { Produit } from '../Entites/Produit.Entites';
import { Router } from '@angular/router';

@Component({
  selector: 'app-produit',
  templateUrl: './produit.component.html',
  styleUrls: ['./produit.component.css']
})
export class ProduitComponent {

  ListProduit: Produit[];
  isLoggedIn: boolean = false; // Propriété pour vérifier l'état de connexion
  messageCommande = "";

  constructor(private service: CrudService, private router: Router) {}

  ngOnInit(): void {
    this.service.getProduit().subscribe(produit => {
      this.ListProduit = produit;
    });

    // Vérifier si l'utilisateur est connecté
    this.isLoggedIn = !!this.service.getUserInfo(); // Méthode fictive pour vérifier l'utilisateur connecté
  }

  reserver(event: any) {
    if (!this.isLoggedIn) {
      this.messageCommande = `<div class="alert alert-warning" role="alert">
        Vous devez être connecté pour réserver.
      </div>`;
      return;
    }

    this.messageCommande = `<div class="alert alert-primary" role="alert">
      Veuillez patienter ...
    </div>`;

    let rq: any = {};
    rq.idClient = this.service.getUserInfo()?.id;
    rq.idProduit = event.id;

    this.service.reserverFromApi(rq).subscribe(
      (data: any) => {
        this.router.navigate(['/mesreservations']).then(() => {
          window.location.reload();
        });

        this.messageCommande = `<div class="alert alert-success" role="alert">
          Réservé avec succès
        </div>`;
      },
      err => {
        this.messageCommande = `<div class="alert alert-warning" role="alert">
          Erreur, veuillez réessayer !!
        </div>`;
      }
    );

    setTimeout(() => {
      this.messageCommande = "";
    }, 3000);
  }

  connexion() {
    this.router.navigate(['/login']).then(() => {
      window.location.reload();
    });
  }
}
