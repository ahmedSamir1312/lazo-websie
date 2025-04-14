import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { ReadMoreDescriptionComponent } from '../../../../shared/read-more-description/read-more-description.component';
import { TranslateModule } from '@ngx-translate/core';
import { CeilPipe } from '../../../../pipes/ceil.pipe';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
 

@Component({
  selector: 'rating-review',
  standalone: true,
  imports: [CommonModule ,TranslateModule, ReadMoreDescriptionComponent,CeilPipe],
  templateUrl: './rating-review.component.html',
  styleUrl: './rating-review.component.scss'
})
export class RatingReviewComponent implements OnInit {
@Input('data') data:any;
public feed_details:any; 
public toggleShow:boolean=false;
public feeds :any = []; 
public isMobile:boolean=false;
  constructor(private observer:BreakpointObserver) {
    this.observer.observe([Breakpoints.XSmall] ).subscribe((screenSizes: any) => { //['(max-width:800px)'] // , Breakpoints.Small , Breakpoints.Medium , Breakpoints.Large ,Breakpoints.XLarge 
      if (screenSizes.matches) { 
        if (screenSizes.breakpoints[Breakpoints.XSmall] ) {  //  mobile and tablet 
          this.isMobile=true;
        } 
      }
      else {
        this.isMobile=false;
      }
    })
  }

  ngOnInit(): void {
    console.log("data",this.data);
    
    this.feed_details=this.data ; 
    this.feeds=this.data?.ratings
    console.log("ratingsratingsratingsratingsratings",this.feed_details)
  }

}
