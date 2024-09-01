import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { ReadMoreDescriptionComponent } from '../../../shared/read-more-description/read-more-description.component';

@Component({
  selector: 'rating-review',
  standalone: true,
  imports: [CommonModule , ReadMoreDescriptionComponent],
  templateUrl: './rating-review.component.html',
  styleUrl: './rating-review.component.scss'
})
export class RatingReviewComponent implements OnInit {
@Input('data') data:any;
public feed_details:any; 
public toggleShow:boolean=false;
public feeds :any = [] ;  //[
  //   {name:'Mohamed Farag' , rate:4.8 , date:'25 Nov, 2024' , imgPath:'assets/no-user.svg' , description:' Lorem ipsum dolor sit amet consectetur. Ac lorem elit sodales urna non turpis ipsum ut. Id fusce placerat eu erat arcu volutpat proin quisque elementum. Nibh pellentesque vitae pretium felis est. In pharetra tellus amet sit pharetra faucibus a dignissim non. Auctor donec senectus pharetra lorem aliquet semper tincidunt. Dictumst in ut leo placerat risus nulla. amet eget a sagittis aliquam diam ornare. Massa habitant enim id praesent montes venenatis. Massa nisl ullamcorper mi dignissim enim sed diam lectus tincidunt. Commodo neque tortor aliquam diam ornare. Massa habitant enim id praesen sed cras. Tortor mauris... Read more'}, 
  //   {name:'Osama Mostafa' , rate:4.2, date:'25 Nov, 2024'  , imgPath:'assets/no-user.svg' , description: 'Lorem ipsum dolor sit amet consectetur. Ac lorem elit sodales urna non turpis ipsum ut. Id fusce placerat eu erat arcu volutpat proin quis  pharetra faucibus a dignissim non. Auctor donec senectus pharetra lorem aliquet semper tin ore'}, 
  //   {name:'Ali Kamal' , rate:4.8  , date:'25 Nov, 2024' , imgPath:'assets/no-user.svg' , description:' Lorem ipsum dolor sit amet consectetur. Ac lorem elit sodales urna non turpis ipsum ut. Id fusce placerat eu erat arcu volutpat proin quisque elementum. Nibh pellentesque vitae pretium felis est. In pharetra tellus amet sit pharetra faucibus a dignissim non. Auctor donec senectus pharetra lorem aliquet semper tincidunt. Dictumst in ut leo placerat risus nulla. amet eget a sagittis aliquam diam ornare. Massa habitant enim id praesent montes venenatis. Massa nisl ullamcorper mi dignissim enim sed diam lectus tincidunt. Commodo neque tortor aliquam diam ornare. Massa habitant enim id praesen sed cras. Tortor mauris... Read more'}, 
  //   {name:'Mohamed El-Sawy' , rate:4.8 , date:'25 Nov, 2024'  , imgPath:'assets/no-user.svg' , description:' Lorem ipsum dolor sit amet consectetur. Ac lorem elit sodales urna non turpis ipsum ut. Id fusce placerat eu erat arcu volutpat proin quisque elementum. Nibh pellentesque vitae pretium felis est. In pharetra tellus amet sit pharetra faucibus a dignissim non. Auctor donec senectus pharetra lorem aliquet semper tincidunt. Dictumst in ut leo placerat risus nulla. amet eget a sagittis aliquam diam ornare. Massa habitant enim id praesent montes venenatis. Massa nisl ullamcorper mi dignissim enim sed diam lectus tincidunt. Commodo neque tortor aliquam diam ornare. Massa habitant enim id praesen sed cras. Tortor mauris... Read more'}, 
  //   {name:'Shrouq Ahmed' , rate:4.8 , date:'25 Nov, 2024'  , imgPath:'assets/no-user.svg' , description: 'Lorem ipsum dolor sit amet consectetur. Ac lorem elit sodales urna non turpis ipsum ut. Id fusce placerat eu erat arcu volutpat proin quisque elementum. Nibh pellentesque vitae pretium felis est. In pharetra tellus amet sit pharetra faucibus a dignissim non. Auctor donec senectus pharetra lorem aliquet semper tincidunt. Dictumst in ut leo placerat risus nulla. amet eget a sagittis aliquam diam ornare. Massa habitant enim id praesent montes venenatis. Massa nisl ullamcorper mi dignissim enim sed diam lectus tincidunt. Commodo neque tortor aliquam diam ornare. Massa habitant enim id praesen sed cras. Tortor mauris... Read more'}, 
  //  ]
  constructor() {}
  ngOnInit(): void {
     this.feed_details=this.data ; 
     this.feeds=this.data?.ratings
  }

}
