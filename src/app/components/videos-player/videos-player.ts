import { Component, ViewChild } from '@angular/core';

@Component({
  selector: 'app-videos-player',
  imports: [],
  templateUrl: './videos-player.html',
  styleUrl: './videos-player.scss',
})
export class VideosPlayer {
  @ViewChild('videosContainer') videosContainer: any; 

  video_urls: string[] = [
    '',
    '',
  ]
  visible_video_index: number = 0;

  ngAfterViewInit() {
    
  }
}
