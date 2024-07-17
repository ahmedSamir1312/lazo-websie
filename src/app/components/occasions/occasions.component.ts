import { Component, OnInit } from '@angular/core';
import { map } from 'rxjs';
import { PublicService } from '../../public.service';

@Component({
  selector: 'app-occasions',
  standalone: true,
  imports: [],
  templateUrl: './occasions.component.html',
  styleUrl: './occasions.component.scss'
})
export class OccasionsComponent implements OnInit {
  occasions:any=[];
  constructor(private public_service:PublicService) {}
  ngOnInit(): void {
    this.occasionsList();
  }
 
  occasionsList() {
    this.public_service.homeOccasions.pipe(map((response:any)=>response)).subscribe((occasions:any)=>{
    this.occasions=occasions;
    //  console.log("homeOccasions",this.occasions)
    })
  }
}
