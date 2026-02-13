import { Component, ElementRef, ViewChild } from '@angular/core';

@Component({
  selector: 'app-videos-player',
  imports: [],
  templateUrl: './videos-player.html',
  styleUrl: './videos-player.scss',
})
export class VideosPlayer {
  @ViewChild('videosContainer', { static: false })
  videosContainer!: ElementRef<HTMLDivElement>;

  video_urls: string[] = [
    'assets/test/test_vid.mov',
    'assets/test/test_vid.mov',
  ]
  visible_video_index: number = 0;

  ngAfterViewInit() {
    let video = this.getVideo();
    this.addVideoUrl(video);
    this.videosContainer.nativeElement.insertAdjacentHTML(
      `beforeend`,
      `
      <video autoplay muted controls loop class="video">
          <source src="${video}">
      </video>
      `
    );
  }

  goDown() {
    // Acquire the current viewed video element
    let videoElement = this.videosContainer.nativeElement.children[0];
    // Add another video
    if (this.visible_video_index < this.video_urls.length-1) {
      let video_url = this.video_urls[this.visible_video_index];
      this.visible_video_index += 1;
      let newVideo = createElementFromHTML(
        `
          <video autoplay muted controls loop class="video">
            <source src="${video_url}">
          </video>
        `
      ) as HTMLElement;
      newVideo.style.transition = 'none';
      newVideo.style.transform = 'translateY(100%)';
      this.videosContainer.nativeElement.appendChild(newVideo as any);
      newVideo.getBoundingClientRect();
      newVideo.style.transition = 'transform 300ms ease';
      requestAnimationFrame(() => {
        newVideo.style.transform = 'translateY(0%)';
      });
    }

    // transform the video smoothly to the top
    (videoElement as any).style.transform = 'translateY(-100%)';
    setTimeout(() => {
      (videoElement as any).remove();
    }, 200)
  }

  getVideo(): string {
    return 'assets/test/test_vid.mov'
  }

  addVideoUrl(url: string) {
    this.video_urls.push(url);
  }

  addVideoElement(url: string) {
    this.videosContainer.nativeElement.insertAdjacentHTML(
      'beforeend',
      `
      <video autoplay muted controls loop class="video">
          <source src="${url}">
      </video>
      `
    )
  }
}

function createElementFromHTML(html: string) {
  const template = document.createElement('template');
  template.innerHTML = html.trim();
  return template.content.firstElementChild;
}
