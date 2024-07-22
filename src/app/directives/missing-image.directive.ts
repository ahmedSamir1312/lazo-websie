import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
  selector: '[appMissingImage]',
  standalone: true
})

export class MissingImageDirective {
 
  constructor(private el: ElementRef) {}

  @HostListener("error")
   onError() {
   
     this.el.nativeElement.src="../../../assets/no-image.jpg";  //placeholder error img 
     this.el.nativeElement.style.maxHeight='150px';
     this.el.nativeElement.style.width='100%';
     this.el.nativeElement.style.borderRadius='5px';
     // border-radius: 10px;
  }
}
 