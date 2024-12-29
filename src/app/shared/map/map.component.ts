import { Component,EventEmitter,OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BsModalRef, ModalModule } from 'ngx-bootstrap/modal';
import { HttpClient, HttpClientJsonpModule, HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import * as L from 'leaflet';
import { catchError, map, Observable, of, timer } from 'rxjs';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { GoogleMapsModule } from '@angular/google-maps';
import { BrowserModule } from '@angular/platform-browser';
//npm install --save-dev @types/leaflet   
//npm install --save-dev @types/leaflet

 
@Component({
  selector: 'map',
  standalone: true,
  imports: [CommonModule ,TranslateModule,ModalModule ,FormsModule , ReactiveFormsModule , 
     HttpClientModule, HttpClientJsonpModule,  GoogleMapsModule],
  templateUrl: './map.component.html',
  styleUrl: './map.component.scss'
})
 
  export class MapComponent    {
    apiLoaded = false;
   // إعدادات الخريطة
    options:google.maps.MapOptions = {
      center: { lat: 24.7136, lng: 46.6753 }, // إحداثيات الرياض
      zoom: 8,
      disableDefaultUI: false, // لإظهار أدوات التحكم
    };
  
    // مواقع العلامات
    markerPositions:google.maps.LatLngLiteral[] = [];
    markerOptions: google.maps.MarkerOptions = { draggable: true };
   
    constructor() {
      // تحميل مكتبة Google Maps API
      this.loadGoogleMapsAPI();
    }
  
    loadGoogleMapsAPI(): void {
      const script = document.createElement('script');
      script.src = `https://maps.googleapis.com/maps/api/js?key=AIzaSyDkp06MnfahObyCPRlGcKB480Pf2FUkPeA`;
      script.async = true;
      script.defer = true;
      script.onload = () => {
        this.apiLoaded = true;
      };
      document.body.appendChild(script);
    }
  
    // إضافة علامة عند النقر على الخريطة
    addMarker(event: google.maps.MapMouseEvent): void {
      if (event.latLng) {
        console.log("latLnglatLng",event )
        const clickedLocation = event.latLng.toJSON();
        this.markerPositions.push(event.latLng.toJSON());
        this.getLocationName(clickedLocation);
      }
    } 
    getLocationName(latLng: google.maps.LatLngLiteral): void {
      const geocoder  = new google.maps.Geocoder();
      if (!geocoder) {
        console.log('Geocoder not loaded yet');
        return;
      }
  
      geocoder.geocode({ location: latLng }).then((response) => {
        if (response.results[0]) {
          console.log('Location Name:', response.results[0].formatted_address);
        } else {
          console.log('No results found');
        }
      }).catch((error) => {
        console.error('Geocoder failed due to: ' + error);
      });
    }
}
