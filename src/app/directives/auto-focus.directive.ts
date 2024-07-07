import { Directive, ElementRef } from '@angular/core';
// import { timer } from 'rxjs';

@Directive({
  selector: '[appAutoFocus]',
  standalone: true
})
export class AutoFocusDirective {

  constructor(private element:ElementRef) { 
 
    // timer(800).subscribe(()=>{
      this.element.nativeElement.focus();
      this.element.nativeElement.style.border='1px solid red' ;
    // })
  }
  
}
