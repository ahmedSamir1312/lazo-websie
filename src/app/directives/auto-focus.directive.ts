import { Directive, ElementRef, HostListener } from '@angular/core';
 

@Directive({
  selector: '[appAutoFocus]',
  standalone: true
})
export class AutoFocusDirective {
  count:number =0 ;
  odd_count:number=0;
  constructor(private element:ElementRef) { 
    // this.element.nativeElement.focus();
    // this.element.nativeElement.style.border='1px solid red' ;
  }

  //@HostListener('mouseenter') mouserenter(){
  @HostListener('click') click(){
    // this.element.nativeElement.style.color='#E21B33' ;
    // let img = this.element.nativeElement.firstElementChild
    // img.style.filter='brightness(0) saturate(100%) invert(24%) sepia(79%) saturate(6043%) hue-rotate(343deg) brightness(90%) contrast(96%)' 
    // img.style.transform='rotate(0deg)' ;
    // img.style.transition='transform 0.5s ease-in-out' ;


   // this.element.nativeElement.click()
  // this.count++;
    
 
    // if(this.count%2==0) {
    //   let img = this.element.nativeElement.firstElementChild
    //   img.style.transform='rotate(0deg)' ;
    //   img.style.transition='transform 0.5s ease-in-out' ;
    //  console.log("even")
    // }else {
    //   this.odd_count++;
     
    //    console.log("odd",this.odd_count)
    //   if(this.odd_count%2==0) { 
    //   let img = this.element.nativeElement.firstElementChild
    //   img.style.transform='rotate(0deg)' ;
    //   img.style.transition='transform 0.5s ease-in-out' ;
    //     console.log("down" )
    //   }else {
    //     let img = this.element.nativeElement.firstElementChild
    //     img.style.transform='rotate(180deg)' ;
    //     img.style.transition='transform 0.5s ease-in-out' ;
    //     console.log("up" )
    //   }
    // }
  
  }

 @HostListener('blur') blur(){
  let img = this.element.nativeElement.firstElementChild
  img.style.transform='rotate(0deg)' ;
  img.style.transition='transform 0.5s ease-in-out' ;
}
}
