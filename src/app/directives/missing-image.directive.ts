import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
  selector: '[appMissingImage]',
  standalone: true
})

export class MissingImageDirective {
 
  constructor(private el: ElementRef) {}

  @HostListener("error")
   onError() {
    // this.el.nativeElement.src="../../../assets/no-image.svg";  //placeholder error img 
    this.el.nativeElement.style.backgroundImage='url(../../../assets/no-image.svg)' ;
    this.el.nativeElement.style.backgroundColor='#fde9eb';
    this.el.nativeElement.style.height='200px';
    // this.el.nativeElement.style.width='100%';
   }
}
 