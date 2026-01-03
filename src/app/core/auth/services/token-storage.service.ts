import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { jwtDecode } from 'jwt-decode';

const TOKEN_KEY = 'auth_token';

interface DecodedToken {
  sub: string; // email
  role: string;
  id: number;
  username: string;
  iat: number;
  exp: number;
}

@Injectable({
  providedIn: 'root'
})
export class TokenStorageService {
  private platformId = inject(PLATFORM_ID);

  constructor() {}

  /**
   * Save JWT token to localStorage
   */
  saveToken(token: string): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.setItem(TOKEN_KEY, token);
    }
  }

  /**
   * Get JWT token from localStorage
   */
  getToken(): string | null {
    if (isPlatformBrowser(this.platformId)) {
      return localStorage.getItem(TOKEN_KEY);
    }
    return null;
  }

  /**
   * Remove JWT token from localStorage
   */
  removeToken(): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem(TOKEN_KEY);
    }
  }

  /**
   * Decode JWT token
   */
  decodeToken(): DecodedToken | null {
    const token = this.getToken();
    if (!token) {
      return null;
    }

    try {
      return jwtDecode<DecodedToken>(token);
    } catch (error) {
      console.error('Error decoding token:', error);
      return null;
    }
  }

  /**
   * Check if token is expired
   */
  isTokenExpired(): boolean {
    const decoded = this.decodeToken();
    if (!decoded) {
      return true;
    }

    const expiryTime = decoded.exp * 1000; // Convert to milliseconds
    return Date.now() >= expiryTime;
  }

  /**
   * Get token expiry date
   */
  getTokenExpiryDate(): Date | null {
    const decoded = this.decodeToken();
    if (!decoded) {
      return null;
    }

    return new Date(decoded.exp * 1000);
  }
}
