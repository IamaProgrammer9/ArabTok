import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class SignInService {
  backendUrl = 'http://127.0.0.1:8000';

  constructor(private http: HttpClient) {}

  signIn(username: string, password: string) {
    return this.http.post<any>(`${this.backendUrl}/api/auth/login`, {
      username: username,
      password: password,
    });
  }
}
