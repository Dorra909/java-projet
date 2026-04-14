import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CrudService } from '../service/crud.service';
import { Contact } from '../Entites/Contact.Entites';

@Component({
  selector: 'app-liste-contact',
  templateUrl: './liste-contact.component.html',
  styleUrls: ['./liste-contact.component.css']
})
export class ListeContactComponent implements OnInit {
  messageCommande=""
  ContactForm:FormGroup
  constructor(private service :CrudService,private router:Router,private fb:FormBuilder) {
    let formControls = {
      nom: new FormControl('',[
        Validators.required,]),
      email: new FormControl('',[
        Validators.required,]),
        tlph: new FormControl('',[
          Validators.required,]),
      sujet: new FormControl('',[
          Validators.required,
        Validators.email]),
      
    msg: new FormControl( '', [
      Validators.required,]),}
     this.ContactForm = this.fb.group(formControls)
   }
   get nom() {return this.ContactForm.get('nom');}
  get email() { return this.ContactForm.get('email');}
  get tlph() {return this.ContactForm.get('tlph');}
  get sujet() {return this.ContactForm.get('sujet');}
  get msg() { return this.ContactForm.get('msg');}

   addNewContact() {
    let data = this.ContactForm.value;
    console.log(data);
    let contact = new Contact(
     undefined, data.nom,data.email,data.tlph,data.sujet,data.msg);
    console.log(contact);

    if (
      data.nom == 0 ||
      data.prenom == 0||
      data.email == 0 ||
      data.mp == 0 ||
      data.role ==0
    ) {
      this.messageCommande =`<div class="alert alert-warning" role="alert">
        service en panne!!!! </div>`
      ;
    } 
      else {
    this.service.addContact(contact).subscribe(
      res=>{
        console.log(res);
          this.messageCommande =`<div class="alert alert-success" role="alert">
        Administrateur ajouté avec succées!!!! </div>`

        this.router.navigate(['/']);
      },
      err=>{
        console.log(err);

           this.messageCommande =`<div class="alert alert-warning" role="alert">
       Probléme de Serveur!!!! </div>`
        }
    )

    }
  }

 ngOnInit(): void {
    }
}


