import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class VideosService {
  apiUrl: string = 'http://127.0.0.1:8000';

  constructor(private http: HttpClient) {}

  publishVideo(data: FormData) {
    return this.http.post(`${this.apiUrl}/api/videos/upload`, data);
  }

  getRandomVideo() {
    return this.http.get<any>(`${this.apiUrl}/api/videos/get_random`);
  }
}
