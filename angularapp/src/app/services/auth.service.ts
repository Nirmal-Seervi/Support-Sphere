import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { User } from '../models/user.model';
import { Login } from '../models/login.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {


  apiUrl="https://ide-aedefacaaffaebfdceacdebbafcfdecbeccfa.premiumproject.examly.io/proxy/8080/users";

  constructor(private httpClient:HttpClient) { }

  register(user:User):Observable<any>{
    return this.httpClient.post(this.apiUrl,user);
  }


  login(login:Login):Observable<any>{
    return this.httpClient.post(this.apiUrl,login)

  }
}
