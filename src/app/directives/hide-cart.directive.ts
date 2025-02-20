import { Directive, ElementRef, EventEmitter, Output, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appHideCart]',
  standalone: true
})
export class HideCartDirective {
  @Output() cartEvent = new EventEmitter<boolean>();
  constructor(private renderer: Renderer2, private el:ElementRef) { }
  ngAfterViewInit() {
   this.renderer.listen(this.el.nativeElement, 'click', () => {
     this.cartEvent.emit(false);
    });
  }
}
