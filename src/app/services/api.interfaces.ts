export interface LoginRequest {
  identifier: string;
  password: string;
  method: number;
}

export interface AuthResponse {
  token: string;
  id: number;
  message: string;
}

export interface PhoneVerificationRequest {
  phoneNumber: string;
}

export interface PhoneVerifyTokenRequest {
  phoneNumber: string;
  token: string;
}

export interface AccountCreationRequest {
  names: string;
  surnames: string;
  address: string | null;
  phoneNumber: string;
  email: string;
  password: string;
  fcmToken: string | null;
}
