import { Directive, ElementRef, EventEmitter, HostListener, Output, Renderer2 } from '@angular/core';

@Directive({
  selector: '[preventClickDrag]',
  standalone: true
})
export class PreventClickDragDirective {
  private isDragging = false;
  private startX = 0;
  private startY = 0;
  private threshold = 10;

  @Output() dragDetected = new EventEmitter<boolean>();

  constructor(private el: ElementRef) {}

  @HostListener('mousedown', ['$event'])
  onMouseDown(event: MouseEvent) {
    this.startX = event.clientX;
    this.startY = event.clientY;
    this.isDragging = false;
  }

  @HostListener('mousemove', ['$event'])
  onMouseMove(event: MouseEvent) {
    const diffX = Math.abs(event.clientX - this.startX);
    const diffY = Math.abs(event.clientY - this.startY);

    if (diffX > this.threshold || diffY > this.threshold) {
      this.isDragging = true;
    }
  }

  @HostListener('mouseup', ['$event'])
  onMouseUp(event: MouseEvent) {
    this.dragDetected.emit(this.isDragging);
    // Reset if needed
    this.isDragging = false;
  }
}