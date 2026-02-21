import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { UserService } from '../../services/user-service';
import { Subscription } from 'rxjs';
import { OverlayHandle, OverlayService } from '../../services/overlay-service';
import { PublishVideo } from '../publish-video/publish-video';

@Component({
  selector: 'app-side-bar',
  imports: [
    RouterModule,
  ],
  templateUrl: './side-bar.html',
  styleUrl: './side-bar.scss',
})
export class SideBar {
  constructor(
    public userService: UserService,
    public overlayService: OverlayService,
  ) {}

  overlay!: OverlayHandle;

  openPublishVideoOverlay() {
    this.overlay = this.overlayService.open(PublishVideo, {
      onOutput: (componentRef) => {
        componentRef.instance.closed.subscribe(() => {
          this.overlay?.close();
        });
      }
    });
  }

  closeOverlay() {}
}
