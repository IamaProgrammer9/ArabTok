import { Component, ElementRef, ViewChild } from '@angular/core';
import { VideosService } from '../../services/videos-service';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-videos-player',
  imports: [],
  templateUrl: './videos-player.html',
  styleUrls: ['./videos-player.scss'],
})
export class VideosPlayer {
  constructor(private videosService: VideosService) {}
  
  @ViewChild('videosContainer') videosContainer!: ElementRef<HTMLElement>;
  videos_list: string[] = [];

  async ngAfterViewInit() {
    await this.loadInitialVideo();
  }

  async loadInitialVideo() {
    let newVideo = await this.getNewVideo();
    this.videos_list.push(newVideo);
    this.appendVideoElement(newVideo);
  }

  async goDown() {
    // previous element
    const previousElement = this.videosContainer.nativeElement.children[0];
    let newVideo = await this.getNewVideo();
    this.videos_list.push(newVideo);
    this.appendVideoElement(newVideo);
    setTimeout(() => {
      this.videosContainer.nativeElement.scrollTo({
        top: this.videosContainer.nativeElement.scrollHeight,
        behavior: 'smooth'
      });
    }, 50)
  }

  appendVideoElement(url: string) {
    const el = createElementFromHTML(`
      <video autoplay class="video" autoplay>
        <source src="${url}">
      </video>
    `)
    this.videosContainer.nativeElement.insertAdjacentElement('beforeend', el);
  }

  async getNewVideo(): Promise<string> {
    const response = await firstValueFrom(
      this.videosService.getRandomVideo()
    );

    return response.video_url;
  }
}

function createElementFromHTML(html: string): Element {
  const template = document.createElement('template');
  template.innerHTML = html.trim();
  return template.content.firstElementChild as Element;
}
