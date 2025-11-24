import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { BehaviorSubject } from 'rxjs';
import { map } from 'rxjs/operators';
import { User } from '../models/user.model';
import { Login } from '../models/login.model';

export class AuthenticationBean {
 
  constructor(
    public userId: number,
    public token: string,
    public role: string
  ) {}
 
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {


  apiUrl="https://8080-fadbaefcebfcaffaebfdceacdebbafcfdecbeccfa.premiumproject.examly.io";

  private isLoggedInSubject = new BehaviorSubject <boolean> (this.hasToken());
  public isLoggedIn$ = this.isLoggedInSubject.asObservable();
  

  constructor(private httpClient:HttpClient) { }

  register(user:User):Observable<any>{
    console.log(user);
    return this.httpClient.post(this.apiUrl+"/api/register",user);
  }

  login(login:Login): Observable<any> {
    return this.httpClient.post<AuthenticationBean>( this.apiUrl+"/api/login",login).pipe(
      map(data => {
    //console.log(data)
    localStorage.setItem('userId', "" + data["userId"]);
    localStorage.setItem('role', data["userRole"]);
    localStorage.setItem('username', login.email);
    localStorage.setItem('token',`Bearer ${data["token"]}`  );
    //console.log(localStorage)
    this.isLoggedInSubject.next(true);
    return data;
    })
    );
  }
  getAuthenticatedUserId(): number {
    return parseInt(localStorage.getItem('userId') || '0');
  }
 
  getRole(): string | null {
    return localStorage.getItem('role');
  }
 
  getAuthenticatedUser(): string | null {
    return localStorage.getItem('username');
  }
 
  getUsername(): string | null {
    return localStorage.getItem('username');
  }
 
  getAuthenticatedToken(): string | null {
    if (this.getAuthenticatedUser())
    return localStorage.getItem('token');
    return null;
  }
 
  isClient(): boolean {
    console.log(localStorage)
    let role = localStorage.getItem('role');
    return role === 'Client';
  }
 
  isManager(): boolean {
    let role = localStorage.getItem('role');
    return role === 'Manager';
  }
 
  isUserLoggedIn(): boolean {
    let user = localStorage.getItem('username');
    return (!!user);
  }
 
  logout(): void {
    localStorage.removeItem('username');
    localStorage.removeItem('token');
    localStorage.removeItem('userId');
    localStorage.removeItem('role');
    this.isLoggedInSubject.next(false);
  }
 
  private hasToken(): boolean {
    return !!localStorage.getItem('token');
  }
 
}
 
  

