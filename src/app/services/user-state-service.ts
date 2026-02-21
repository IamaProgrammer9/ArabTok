import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UserStateService {
  backendUrl: string = 'http://127.0.0.1:8000';

  constructor(private http: HttpClient) {}

  getUserInfo(): Observable<any> {
    return this.http.get(`${this.backendUrl}/api/auth/get/user_info`);
  }
}
