import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
  selector: '[appMissingImage]',
  standalone: true
})

export class MissingImageDirective {
 
  constructor(private el: ElementRef) {}

  @HostListener("error")
   onError() {
    this.el.nativeElement.src="../../../assets/no-image.svg";  //placeholder error img 
    this.el.nativeElement.style.backgroundColor='#fde9eb';
    this.el.nativeElement.style.maxHeight='180px';
    this.el.nativeElement.style.width='100%';
  }
}
 