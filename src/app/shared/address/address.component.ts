import { CommonModule } from '@angular/common';
import { Component, OnInit, ViewChild } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatStepperModule ,MatStepper} from '@angular/material/stepper';
import { timer } from 'rxjs';
import { MapComponent } from '../map/map.component';

@Component({
  selector: 'app-address',
  standalone: true,
  imports: [CommonModule ,FormsModule ,ReactiveFormsModule ,MatStepperModule , MapComponent],
  templateUrl: './address.component.html',
  styleUrl: './address.component.scss'
})
export class AddressComponent implements OnInit {
  @ViewChild('stepper', { static: false }) public stepper!: MatStepper;
  isLinear = false;
  addresses:any=[] ;
  constructor(){

  }
  ngOnInit(): void {
    
  }
  
  getUserLocation(event:any ) {
    if(Object.keys(event).length!=0) {
      console.log("getUserLocation",event)
      timer(100).subscribe(()=>{
        this.stepper.previous()
      })
    }
  }
}
