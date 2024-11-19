import { Component,EventEmitter,OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BsModalRef, ModalModule } from 'ngx-bootstrap/modal';
import { HttpClient } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import * as L from 'leaflet';
import { timer } from 'rxjs';

//npm install --save-dev @types/leaflet   
//npm install --save-dev @types/leaflet

const DefaultIcon = L.icon({
  iconUrl: 'assets/images/marker-icon.png', // Adjust path to match where your images are
  shadowUrl: 'assets/images/marker-shadow.png', // Adjust path
  iconSize: [40, 41], // Size of the icon
  iconAnchor: [12, 41], // Point of the icon which corresponds to marker's location
  popupAnchor: [1, -34], // Point from which the popup should open relative to the iconAnchor
  shadowSize: [41, 41] // (Optional) Shadow size
});
L.Marker.prototype.options.icon = DefaultIcon;

@Component({
  selector: 'map',
  standalone: true,
  imports: [CommonModule ,ModalModule ,FormsModule , ReactiveFormsModule],
  templateUrl: './map.component.html',
  styleUrl: './map.component.scss'
})
 
  export class MapComponent  implements OnInit {
    
    map!: L.Map;
    marker!: L.Marker;
    searchQuery: any;
    Location_name: any;
    long:any=46.738586;
    lat:any=24.774265;
    public event: EventEmitter<any> = new EventEmitter();
  constructor(private http: HttpClient ,  public bsModalRef: BsModalRef){
 
   
  }
  // constructor(private http: HttpClient, @Inject(MAT_DIALOG_DATA) public data: any,
  
  // public dialogRef: MatDialogRef<MapComponent> ) {
  //   if(this.data.data && this.data.data.address !=null){
  //     this.Location_name=this.data.data.address
  //     const long_lat:any = this.data.data.lat_lng.split(',');
  //     this.long=long_lat[0]
  //     this.lat=long_lat[1]
  //   }
  // }
  
  ngOnInit(): void {
  } 
 
  ngAfterViewInit(){
    timer(100).subscribe(()=>{
      this.initializeMap();
    })
 
  }

  initializeMap() {
    // إنشاء الخريطة مع موقع مبدئي
    this.map = L.map('map').setView([this.lat, this.long],9);
    this.marker = L.marker([this.lat, this.long]).addTo(this.map);
 
    this.reverseGeocode(this.lat, this.long);
    // إضافة طبقة OpenStreetMap
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(this.map);
  
    // إضافة الحدث عند النقر على الخريطة
    this.map.on('click', (event) => {
      this.lat = event.latlng.lat;
      this.long = event.latlng.lng;
      this.reverseGeocode(this.lat, this.long);
  
      // إزالة العلامة القديمة إذا كانت موجودة
      if (this.marker) {
        this.map.removeLayer(this.marker);
      }
     
     // إضافة علامة جديدة من غير Popup
     this.marker = L.marker([this.lat, this.long ]).addTo(this.map);
    });
   
  }
   
  reverseGeocode(lat: number, lon: number)  {
    const url = `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json&addressdetails=1`;
  
    this.http.get(url).subscribe((response: any) => {
     this.Location_name=response.display_name || 'Unknown location'
      // alert(`Latitude: ${lat}, Longitude: ${lon}\nLocation Name: ${locationName}`);
    }, (error:any) => {
      console.error('Error in geocoding:', error);
      //alert('Failed to retrieve location name.');
    });
  }
  
  searchLocation(query: string) {
    const url = `https://nominatim.openstreetmap.org/search?q=${query}&format=json&addressdetails=1`;
    this.http.get(url).subscribe((response: any) => {
      if (response && response.length > 0) {
        this.lat = response[0].lat;
        this.long = response[0].lon;
        const locationName = response[0].display_name || 'Unknown location';
        this.Location_name = locationName;
        // الانتقال إلى الموقع الذي تم العثور عليه
        this.map.setView([this.lat, this.long], 13);
        // إضافة Marker
        if (this.marker) {
          this.marker.setLatLng([this.lat, this.long]).bindPopup(locationName).openPopup();
        } else {
          this.marker = L.marker([this.lat, this.long]).addTo(this.map).bindPopup(locationName).openPopup();
        }
      } else {
        // alert('No results found for your search.');
      }
    }, (error:any) => {
      console.error('Error in geocoding search:', error);
      // alert('Failed to search location.');
    });
  }

  locateUser() {
    // الحصول على الموقع الحالي للمستخدم
    if (navigator.geolocation) {
         navigator.geolocation.getCurrentPosition((position) => {
         this.lat = position.coords.latitude;
         this.long = position.coords.longitude;
         this.reverseGeocode( this.lat, this.long )
          // تعيين الموقع على الخريطة
          this.map.setView([this.lat, this.long], 13);
  
          // إضافة Marker للموقع الحالي
          if (this.marker) {
            this.marker.setLatLng([this.lat, this.long]);
          } else {
            this.marker = L.marker([this.lat, this.long]).addTo(this.map)
          }
          let form ={
            lat:this.lat ,
            long:this.long,
            location:this.Location_name
          }
          this.event.emit(form)
          this.bsModalRef.hide();
        },
        (error) => {
          //alert('Unable to retrieve your location');
        }
      );
    } else {
      //alert('Geolocation is not supported by this browser.');
    }
  }
  
  close(){
    let form ={
      lat:this.lat ,
      long:this.long,
      location:this.Location_name
    }
    this.event.emit(form);
    timer(200).subscribe(()=>{
      this.bsModalRef.hide()
    })
  }
}
