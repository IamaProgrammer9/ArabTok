import { Injectable, signal } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  userName = signal('');
  isSignedIn = signal(false);

  setUserName(name: string) {
    this.userName.set(name);
  }

  updateAuthenticationStatus(state: boolean) {
    this.isSignedIn.set(state);
  }
}
