import { Component, signal } from '@angular/core';
import { SideBar } from "./components/side-bar/side-bar";
import { VideosPlayer } from "./components/videos-player/videos-player";
import { RouterOutlet } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { UserStateService } from './services/user-state-service';
import { UserService } from './services/user-service';

@Component({
  selector: 'app-root',
  imports: [SideBar, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('ArabTokFrontend');

  constructor(
    private userStateService: UserStateService,
    private userService: UserService,
  ) {}

  ngOnInit() {
    this.getUserInfo();
  }

  getUserInfo() {
    this.userStateService.getUserInfo().subscribe({
      next: (res) => {
        this.userService.setUserName(res.username);
        this.userService.updateAuthenticationStatus(true);
      },
      error: (err) => {}
    })
  }
}
