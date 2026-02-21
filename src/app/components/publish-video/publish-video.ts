import { ChangeDetectorRef, Component, EventEmitter, Output } from '@angular/core';
import { OverlayHandle } from '../../services/overlay-service';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { VideosService } from '../../services/videos-service';

@Component({
  selector: 'app-publish-video',
  imports: [
    ReactiveFormsModule,
],
  templateUrl: './publish-video.html',
  styleUrl: './publish-video.scss',
})
export class PublishVideo {
  @Output() closed = new EventEmitter<void>();
  form: FormGroup;
  video_snapshot: string | null = null;
  error: boolean = false;
  message: string = 'Your info';

  constructor(
    private cdr: ChangeDetectorRef,
    private videosService: VideosService
  ) {
    this.form = new FormGroup({
      title: new FormControl('', Validators.required),
      description: new FormControl(''),
      video: new FormControl(null, Validators.required) // file control
    });
  }

  onVideoChange(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const video = input.files[0];
      this.form.patchValue({ video });
      const url = URL.createObjectURL(video); // create a blob URL

      const videoEl = document.createElement('video');
      videoEl.src = url;
      videoEl.currentTime = 1; // set to first frame

      // Wait until video metadata is loaded
      videoEl.addEventListener('loadeddata', () => {
        const canvas = document.createElement('canvas');
        canvas.width = videoEl.videoWidth;
        canvas.height = videoEl.videoHeight;

        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(videoEl, 0, 0, canvas.width, canvas.height);
          this.video_snapshot = canvas.toDataURL('image/png'); // get image as base64
          this.cdr.detectChanges();
        }

        URL.revokeObjectURL(url); // free memory
      });
    }
  }

  publishVideo() {
    if (!this.form.valid) {
      this.error = true;
      this.message = 'Complete publish video info!';
      return;
    }
    const formData = new FormData();
    formData.set('video', this.form.get('video')?.value as any);
    formData.set('title', this.form.get('title')?.value as any);
    formData.set('description', this.form.get('description')?.value as any);
    this.videosService.publishVideo(formData).subscribe({
      next: (res) => {
        this.close();
      },
      error: (err) => {
        this.error = true;
        this.message = 'An error happened, try again';
      }
    });
  }

  close() {
    this.closed.emit();
  }
}
