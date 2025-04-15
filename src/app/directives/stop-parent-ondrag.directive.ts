// import { Directive, EventEmitter, HostListener, Output } from '@angular/core';

// @Directive({
//   selector: '[stopParentOndrag]',
//   standalone: true
// })
// export class StopParentOndragDirective {
//   @Output() dragStarted = new EventEmitter<void>();
//   @Output() dragEnded = new EventEmitter<void>();
//   @Output() dragDetected = new EventEmitter<boolean>(); // Emits true/false based on drag state

//   private startX = 0;
//   private startY = 0;
//   private threshold = 10;
//   private dragging = false;

 
//   @HostListener('mousedown', ['$event'])
//   onMouseDown(event: MouseEvent) {
//     this.startX = event.clientX;
//     this.startY = event.clientY;
//     this.dragging = false;
//   }

//   @HostListener('mousemove', ['$event'])
//   onMouseMove(event: MouseEvent) {
//     const diffX = Math.abs(event.clientX - this.startX);
//     const diffY = Math.abs(event.clientY - this.startY);
//     if (!this.dragging && (diffX > this.threshold || diffY > this.threshold)) {
//       this.dragging = true;
//       this.dragStarted.emit();
//       this.dragDetected.emit(true); // Emit drag detected
//     }
//   }

//   @HostListener('mouseup')
//   onMouseUp() {
//     if (this.dragging) {
//       this.dragEnded.emit();
//       this.dragDetected.emit(false); // Emit drag ended
//     }
//     this.dragging = false;
//   }

//   @HostListener('click', ['$event'])
//   onClick(event: MouseEvent) {
//     if (this.dragging) {
//       event.preventDefault();
//       event.stopImmediatePropagation();
//     }
//   }

//   // 📱 Touch Events
//   @HostListener('touchstart', ['$event'])
//   onTouchStart(event: TouchEvent) {
//     const touch = event.touches[0];
//     this.startX = touch.clientX;
//     this.startY = touch.clientY;
//     this.dragging = false;
//   }

//   @HostListener('touchmove', ['$event'])
//   onTouchMove(event: TouchEvent) {
//     const touch = event.touches[0];
//     const diffX = Math.abs(touch.clientX - this.startX);
//     const diffY = Math.abs(touch.clientY - this.startY);
//     if (!this.dragging && (diffX > this.threshold || diffY > this.threshold)) {
//       this.dragging = true;
//       this.dragStarted.emit();
//       this.dragDetected.emit(true); // Emit drag detected
//     }
//   }

//   @HostListener('touchend')
//   onTouchEnd() {
//     if (this.dragging) {
//       this.dragEnded.emit();
//       this.dragDetected.emit(false); // Emit drag ended
//     }
//     this.dragging = false;
//   }

//   @HostListener('touchcancel')
//   onTouchCancel() {
//     this.dragging = false;
//     this.dragDetected.emit(false); // Emit drag ended
//   }
// }


import { Directive, EventEmitter, HostListener, Output } from '@angular/core';

@Directive({
  selector: '[stopParentOndrag]',
  standalone: true
})
export class StopParentOndragDirective {
  @Output() dragStarted = new EventEmitter<void>();
  @Output() dragEnded = new EventEmitter<void>();
  @Output() dragDetected = new EventEmitter<boolean>(); // Emits true/false based on drag state

  private startX = 0;
  private startY = 0;
  private threshold = 10;
  private dragging = false;

 
  @HostListener('mousedown', ['$event'])
  onMouseDown(event: MouseEvent) {
    this.startX = event.clientX;
    this.startY = event.clientY;
    this.dragging = false;
  }

  @HostListener('mousemove', ['$event'])
  onMouseMove(event: MouseEvent) {
    const diffX = Math.abs(event.clientX - this.startX);
    const diffY = Math.abs(event.clientY - this.startY);
    if (!this.dragging && (diffX > this.threshold || diffY > this.threshold)) {
      this.dragging = true;
      this.dragStarted.emit();
      this.dragDetected.emit(true); // Emit drag detected
    }
  }

  @HostListener('mouseup')
  onMouseUp() {
    if (this.dragging) {
      this.dragEnded.emit();
      this.dragDetected.emit(false); // Emit drag ended
    }
    this.dragging = false;
  }

  @HostListener('click', ['$event'])
  onClick(event: MouseEvent) {
    if (this.dragging) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  }

  // 📱 Touch Events
  @HostListener('touchstart', ['$event'])
  onTouchStart(event: TouchEvent) {
    const touch = event.touches[0];
    this.startX = touch.clientX;
    this.startY = touch.clientY;
    this.dragging = false;
  }

  @HostListener('touchmove', ['$event'])
  onTouchMove(event: TouchEvent) {
    const touch = event.touches[0];
    const diffX = Math.abs(touch.clientX - this.startX);
    const diffY = Math.abs(touch.clientY - this.startY);
    if (!this.dragging && (diffX > this.threshold || diffY > this.threshold)) {
      this.dragging = true;
      this.dragStarted.emit();
      this.dragDetected.emit(true); // Emit drag detected
    }
  }

  @HostListener('touchend')
  onTouchEnd() {
    if (this.dragging) {
      this.dragEnded.emit();
      this.dragDetected.emit(false); // Emit drag ended
    }
    this.dragging = false;
  }

  @HostListener('touchcancel')
  onTouchCancel() {
    this.dragging = false;
    this.dragDetected.emit(false); // Emit drag ended
  }
}
