import { CommonModule } from '@angular/common';
import { Component, ElementRef, Input, OnInit, Renderer2, ViewChild } from '@angular/core';
import { timer } from 'rxjs';

@Component({
  selector: 'read-more-description',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './read-more-description.component.html',
  styleUrl: './read-more-description.component.scss'
})
export class ReadMoreDescriptionComponent implements OnInit {
  toogleShowText:boolean=false;
  showMore:boolean=false;
  @Input('data') data:any;
  @ViewChild('description') description!:ElementRef;
  @ViewChild('descParent') descParent!:ElementRef;

  constructor(private renderer:Renderer2) {}

  ngOnInit(): void {
    // console.log("description",this.data)
  } 
    
  ngAfterContentInit(){
    timer(100).subscribe(()=>{
       this.renderer.setStyle(this.descParent.nativeElement,'max-height', '50px' );
       this.renderer.setStyle(this.descParent.nativeElement,'overflow', 'hidden' );
    
      if(this.description.nativeElement.clientHeight > this.descParent.nativeElement.clientHeight ) {
        // this.renderer.addClass(this.descParent.nativeElement,'vertical_overflow')
         this.showMore=true ;
         this.toogleShowText=true;
       } 
     })
  }
   
  readMore() {
    this.toogleShowText=!this.toogleShowText ;
 
     if(this.description.nativeElement.clientHeight > this.descParent.nativeElement.clientHeight && !this.toogleShowText) {
      this.renderer.setStyle(this.descParent.nativeElement,'max-height', 'initial' );
      this.renderer.setStyle(this.descParent.nativeElement,'overflow', 'visible' );
    //  this.renderer.removeClass(this.descParent.nativeElement,'vertical_overflow')
    }
    else {
      this.renderer.setStyle(this.descParent.nativeElement,'max-height', '50px' );
      this.renderer.setStyle(this.descParent.nativeElement,'overflow', 'hidden' ); 
    //  this.renderer.addClass(this.descParent.nativeElement,'vertical_overflow')
    }
  }

}
