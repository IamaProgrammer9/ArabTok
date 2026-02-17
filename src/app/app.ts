import { Component, signal } from '@angular/core';
import { SideBar } from "./components/side-bar/side-bar";
import { VideosPlayer } from "./components/videos-player/videos-player";
import { RouterOutlet } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  imports: [SideBar, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('ArabTokFrontend');

}
