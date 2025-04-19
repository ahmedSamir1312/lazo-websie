import { Directive, ElementRef, EventEmitter, Output, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appHideCart]',
  standalone: true
})
export class HideCartDirective {
  @Output() cartEvent = new EventEmitter<boolean>();
  @Output() notificationEvent = new EventEmitter<boolean>();
  @Output() filterEvent = new EventEmitter<boolean>();
  @Output() categoryMenuEvent = new EventEmitter<boolean>();
  constructor(private renderer: Renderer2, private el:ElementRef) { }
  ngAfterViewInit() {
   this.renderer.listen(this.el.nativeElement, 'click', () => {
     this.cartEvent.emit(false);
    });

    this.renderer.listen(this.el.nativeElement, 'click', () => {
      this.notificationEvent.emit(false);
     });

     this.renderer.listen(this.el.nativeElement, 'click', () => {
      this.filterEvent.emit(false);
     });

     this.renderer.listen(this.el.nativeElement, 'click', () => {
      this.categoryMenuEvent.emit(false);
     });
  }
}
