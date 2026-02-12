import { Component, signal } from '@angular/core';
import { SideBar } from "./components/side-bar/side-bar";
import { VideosPlayer } from "./components/videos-player/videos-player";

@Component({
  selector: 'app-root',
  imports: [SideBar, VideosPlayer],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('ArabTokFrontend');
}
