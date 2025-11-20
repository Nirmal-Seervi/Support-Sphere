import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { User } from '../models/user.model';
import { Login } from '../models/login.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {


  apiUrl="https://8080-aedefacaaffaebfdceacdebbafcfdecbeccfa.premiumproject.examly.io";

  constructor(private httpClient:HttpClient) { }

  register(user:User):Observable<any>{
    console.log(user);
    return this.httpClient.post(this.apiUrl+"/api/register",user);
  }


  login(login:Login):Observable<any>{
    console.log(login);
    return this.httpClient.post(this.apiUrl+"/api/login",login)
  }
  
  // Check if logged in
  public isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  // Logout user
  public logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
  }

  public setUserSession(response:any):void{
    localStorage.setItem('token',response.jwtToken);
    localStorage.setItem('role',response.role);
    localStorage.setItem('username',response.username);
  }

  public getToken():string|null{
    return localStorage.getItem('token');
  }
}
