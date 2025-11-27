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

  // CHANGE THIS TO YOUR BACKEND URL (you already have it)
  apiUrl = "https://8080-cdaecdfcccaffaebfdceacdebbafcfdecbeccfa.premiumproject.examly.io";


  private isLoggedInSubject = new BehaviorSubject<boolean>(this.hasToken());
  public isLoggedIn$ = this.isLoggedInSubject.asObservable();

  constructor(private httpClient: HttpClient) { }

  // OLD register → REMOVE (we don't use it anymore)
  // register(user: User): Observable<any> { ... }

  // NEW: STEP 1 — SEND OTP ONLY (user not saved yet)
  sendRegistrationOtp(user: User): Observable<any> {
    return this.httpClient.post(`${this.apiUrl}/api/register`, user);
  }

  // NEW: STEP 2 — VERIFY OTP & COMPLETE REGISTRATION
  verifyRegistrationOtp(email: string, otp: string): Observable<any> {
    return this.httpClient.post(`${this.apiUrl}/api/verify-otp`, { email, otp });
  }

  // LOGIN (unchanged — perfect)
  login(login: Login): Observable<any> {
    return this.httpClient.post<AuthenticationBean>(`${this.apiUrl}/api/login`, login).pipe(
      map(data => {
        localStorage.setItem('userId', "" + data["userId"]);
        localStorage.setItem('role', data["userRole"] || data["role"]);
        localStorage.setItem('username', login.email);
        localStorage.setItem('token', `Bearer ${data["token"]}`);
        this.isLoggedInSubject.next(true);
        return data;
      })
    );
  }

  // ALL YOUR OTHER METHODS (keep them — they are perfect)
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
    return localStorage.getItem('role') === 'Client';
  }

  isManager(): boolean {
    return localStorage.getItem('role') === 'Manager';
  }

  isUserLoggedIn(): boolean {
    return !!localStorage.getItem('username');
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