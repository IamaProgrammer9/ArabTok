import { ComponentRef, Injectable, Type } from '@angular/core';
import { Overlay, OverlayModule, OverlayRef } from '@angular/cdk/overlay';
import { ComponentPortal } from '@angular/cdk/portal';


@Injectable({
  providedIn: 'root',
})
export class OverlayService {
  constructor(private overlay: Overlay) {}

  open<T>(component: Type<T>, config?: { onOutput?: (componentRef: ComponentRef<T>) => void }): OverlayHandle {
    const overlayRef = this.overlay.create({
      hasBackdrop: true,
      positionStrategy: this.overlay.position()
        .global()
        .centerHorizontally()
        .centerVertically(),
    });

    const portal = new ComponentPortal(component);
    const componentRef = overlayRef.attach(portal);

    overlayRef.backdropClick().subscribe(() => overlayRef.dispose());

    // Let parent subscribe to @Output events
    config?.onOutput?.(componentRef);

    return new OverlayHandle(overlayRef);
  }
}

export class OverlayHandle {
  constructor(private overlayRef: OverlayRef) {}

  close() {
    this.overlayRef.dispose();
  }
}

