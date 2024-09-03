import { Directive, ElementRef, HostListener, OnInit } from '@angular/core';
// import { timer } from 'rxjs';
 
@Directive({
  selector: '[accordionRotateImage]',
  standalone: true
})
export class AccordionRotateImageDirective implements OnInit {
    count:number =0 ;
  img:any='' ;

  constructor(private element:ElementRef) {
     this.img = this.element.nativeElement.getElementsByTagName('img')[0]
 }

  ngOnInit():void {}
 
  @HostListener('click') changeStatus(){      
    //  this.count++ ;
    //  if(this.count%2==0) {
    //     this.img.style.transform='rotate(180deg)' ;
    //     this.img.style.transition='transform 0.2s ease-in-out' ;
    //     console.log("even")
    //   }
    //   else {
    //     this.img.style.transform='rotate(0deg)' ;
    //     this.img.style.transition='transform 0.2s ease-in-out' ;
    //     console.log("up" )
    //   }

  //  timer(200).subscribe((res:any)=>{

    // let expanded_element = this.element.nativeElement.getElementsByClassName('accordion-toggle')[0].getAttribute("aria-expanded") ;
    //   if(expanded_element == 'true') {
    //    this.img.style.transform='rotate(180deg)' ;
    //     this.img.style.transition='transform 0.2s ease-in-out' ;
    //   }
    //   else if(expanded_element == 'false') {
    //     this.img.style.transform='rotate(0deg)' ;
    //     this.img.style.transition='transform 0.2s ease-in-out' ;
    //   }

  //  })
  }
}
