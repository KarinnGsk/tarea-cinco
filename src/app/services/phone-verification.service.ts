import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PhoneVerificationRequest, PhoneVerifyTokenRequest, AccountCreationRequest, AuthResponse } from './api.interfaces';

const VERIFY_INIT_URL = 'https://wallet-ceutec-api.azurewebsites.net/api/phoneverifications';
const VERIFY_TOKEN_URL = 'https://wallet-ceutec-api.azurewebsites.net/api/phoneverifications/verify';
const CREATE_ACCOUNT_URL = 'https://wallet-ceutec-api.azurewebsites.net/api/accounts';

@Injectable({
  providedIn: 'root'
})
export class PhoneVerificationService {

  private tempRegistrationData: AccountCreationRequest | null = null;

  constructor(private http: HttpClient) { }

  setTempData(data: AccountCreationRequest) {
    this.tempRegistrationData = data;
  }

  getTempData(): AccountCreationRequest | null {
    return this.tempRegistrationData;
  }

  initiateVerification(phoneNumber: string): Observable<any> {
    const body: PhoneVerificationRequest = { phoneNumber };
    return this.http.post(VERIFY_INIT_URL, body);
  }

  verifyToken(phoneNumber: string, token: string): Observable<any> {
    const body: PhoneVerifyTokenRequest = { phoneNumber, token };
    return this.http.post(VERIFY_TOKEN_URL, body);
  }

  createAccount(data: AccountCreationRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(CREATE_ACCOUNT_URL, data);
  }
}