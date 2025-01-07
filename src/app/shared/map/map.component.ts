import { Component ,EventEmitter,OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ModalModule } from 'ngx-bootstrap/modal';
import { HttpClientJsonpModule, HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { GoogleMapsModule } from '@angular/google-maps';
 
@Component({
  selector: 'map',
  standalone: true,
  imports: [CommonModule ,TranslateModule,ModalModule ,FormsModule , ReactiveFormsModule , HttpClientModule, HttpClientJsonpModule,  GoogleMapsModule],
  templateUrl: './map.component.html',
  styleUrl: './map.component.scss'
})
 
export class MapComponent implements OnInit{
  public apiLoaded:boolean = false;
  public address:any='';
  public position:any;
  markerPositions:google.maps.LatLngLiteral[]=[] ;
  markerOptions: google.maps.MarkerOptions = { draggable: true };
  options:google.maps.MapOptions = {
    center: { lat: 24.7136, lng: 46.6753 }, // إحداثيات الرياض
    zoom: 8,
    disableDefaultUI: false, // لإظهار أدوات التحكم
  };
  public event: EventEmitter<any> = new EventEmitter();
  constructor() {
    this.loadGoogleMapsAPI();
  }

  ngOnInit(): void {
 
  }
  
  loadGoogleMapsAPI(): void {
    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=AIzaSyD9ayilZc7hM7sMmdx_MSDzSrms92KFttQ`; //AIzaSyDkp06MnfahObyCPRlGcKB480Pf2FUkPeA
    script.async = true;
    script.defer = true;
    script.onload = () => {
      this.apiLoaded = true;
    };
    document.body.appendChild(script);
  }

  addMarker(event: google.maps.MapMouseEvent): void {
    if (event.latLng) {
      console.log("latLnglatLng",event.latLng.toJSON() )
      this.position=event.latLng.toJSON();  // this.position.lat // this.position.lng
      const clickedLocation = event.latLng.toJSON();
      this.markerPositions[0]=(event.latLng.toJSON());
      this.getLocationName(clickedLocation)
    }
  } 

  getLocationName(latLng: google.maps.LatLngLiteral): void {
    const geocoder  = new google.maps.Geocoder();
    if (!geocoder) {
      // console.log('Geocoder not loaded yet');
      return;
    }

    geocoder.geocode({ location: latLng }).then((response) => {
      if (response.results[0]) {
        this.address=response.results[0].formatted_address
        console.log('Location Name:',response.results[0]);
        let form ={
          lat:this.position.lat ,
          long:this.position.lng,
          location:this.address
        }
        this.event.emit(form) ;
       
      } else {
        // console.log('No results found');
      }
    }).catch((error) => {
      // console.error('Geocoder failed due to: ' + error);
    });
  }
  
}
