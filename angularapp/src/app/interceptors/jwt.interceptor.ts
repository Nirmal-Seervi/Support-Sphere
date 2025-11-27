import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor
} from '@angular/common/http';
import { AuthService } from '../services/auth.service';

@Injectable()
export class JwtInterceptor implements HttpInterceptor {
  
  constructor(private authService: AuthService) {}
 
  intercept(request: HttpRequest<any>, next: HttpHandler) {
    const basicAuthHeaderString = this.authService.getAuthenticatedToken();
    const username = this.authService.getAuthenticatedUser();
    console.log(basicAuthHeaderString)
 
    // URLs where token should NOT be added
    const excludedUrls = ['/api/register', '/api/login','api/verify-otp'];
 
    // Check if current request URL matches any excluded URL
    const shouldExclude = excludedUrls.some(url => request.url.includes(url));
 
    if (!shouldExclude && basicAuthHeaderString && username) {
      request = request.clone({
        setHeaders: {
          Authorization: basicAuthHeaderString
        }
      });
    }
 
    return next.handle(request);
  }
  
}
