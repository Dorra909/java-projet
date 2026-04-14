import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { JwtHelperService } from '@auth0/angular-jwt';
import { Contact } from 'src/app/Entites/Contact.Entites'; 
import { Client } from 'src/app/Entites/Client.Entites';
import { Produit } from '../Entites/Produit.Entites';

@Injectable({
  providedIn: 'root'
})
export class CrudService {
  isLoggedIn(): boolean {
    let token = localStorage.getItem("myToken");

    if (token) {
      return true ;
    } else {
      return false;
    }
  }
  
  loginUserUrl='http://localhost:8081/api/client/login'
  apiUrl="http://localhost:8081/api"
  constructor(private http:HttpClient) { }
  addContact(contact:Contact)
   {
    return this.http.post<any>(this.apiUrl+"/contact",contact);
   }
   getContact(): Observable<Contact[]>{
    return this.http.get<Contact[]>(this.apiUrl + "/contact");
  }

DeleteContact(id : number){
    const url =`${this.apiUrl+"/contact"}/${id}` 
    return this.http.delete(url )
  }


  getProduit(): Observable<Produit[]> {
    return this.http.get<Produit[]>(`${this.apiUrl}/Produit`);
  }

loginContact(contact:Contact){
  return this.http.post<any>(this.loginUserUrl, contact);
}
addClient(client:Client)
   {
    return this.http.post<any>(this.apiUrl+"/client",client);
   }
   getClient(): Observable<Contact[]>{
    return this.http.get<Client[]>(this.apiUrl + "/client");
  }
  loginClient(client:Client){
    return this.http.post<any>(this.loginUserUrl, client);
  }

  reserverFromApi(rq:any){
    return this.http.post<any>( "http://localhost:8081/api/commande" ,rq);
 }

 getAllReservationbyClientId(){
  return this.http.get<any>( "http://localhost:8081/api/commande/get-all-by-id-Client/"+this.getUserInfo()?.id );
}
getUserInfo()
{
  var token = localStorage.getItem("myToken");
  const helper = new JwtHelperService();

  const decodedToken = helper.decodeToken(token);
   
  // Other functions
  const expirationDate = helper.getTokenExpirationDate(token);
  const isExpired = helper.isTokenExpired(token);
  //var decoded:any = jwt_decode(token);
  var decoded:any
  return decodedToken?.data
}
}
