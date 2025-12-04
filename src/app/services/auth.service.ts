import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Preferences } from '@capacitor/preferences';
import { LoginRequest, AuthResponse } from './api.interfaces';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

const API_URL = 'https://wallet-ceutec-api.azurewebsites.net/api/auth/login';
const TOKEN_KEY = 'auth-token';
const USER_ID_KEY = 'user-id';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private http: HttpClient, private router: Router) { }

  login(credentials: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(API_URL, credentials).pipe(
      tap(res => {
        this.saveAuthData(res.token, res.id);
      })
    );
  }

  async saveAuthData(token: string, userId: number) {
    await Preferences.set({ key: TOKEN_KEY, value: token });
    await Preferences.set({ key: USER_ID_KEY, value: userId.toString() });
    this.router.navigateByUrl('/home', { replaceUrl: true });
  }

  async logout() {
    await Preferences.remove({ key: TOKEN_KEY });
    await Preferences.remove({ key: USER_ID_KEY });
    this.router.navigateByUrl('/login', { replaceUrl: true });
  }
}