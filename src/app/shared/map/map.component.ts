import { Component,OnInit } from '@angular/core';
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
    data:any ;
    map!: L.Map;
    marker!: L.Marker;
    searchQuery: any;
    Location_name: any;
    lon: any=46.738586;
    lat: any=24.774265;
 
  constructor(private http: HttpClient ,  public bsModalRef: BsModalRef){
 
    console.log("data",this.data)
  }
  // constructor(private http: HttpClient, @Inject(MAT_DIALOG_DATA) public data: any,
  
  // public dialogRef: MatDialogRef<MapComponent> ) {
  //   if(this.data.data && this.data.data.address !=null){
  //     this.Location_name=this.data.data.address
  //     const long_lat:any = this.data.data.lat_lng.split(',');
  //     this.lon=long_lat[0]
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
    this.map = L.map('map').setView([this.lat, this.lon], 13);
    this.marker = L.marker([this.lat, this.lon]).addTo(this.map);
 
    this.reverseGeocode(this.lat, this.lon);
    // إضافة طبقة OpenStreetMap
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(this.map);
  
    // إضافة الحدث عند النقر على الخريطة
    this.map.on('click', (event) => {
      this.lat = event.latlng.lat;
     this.lon = event.latlng.lng;
      this.reverseGeocode(this.lat, this.lon);
  
      // إزالة العلامة القديمة إذا كانت موجودة
      if (this.marker) {
        this.map.removeLayer(this.marker);
      }
     
     // إضافة علامة جديدة من غير Popup
     this.marker = L.marker([this.lat, this.lon ]).addTo(this.map);
    });
   
  }
  
  locateUser() {
    // الحصول على الموقع الحالي للمستخدم
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          this.lat = position.coords.latitude;
         this.lon = position.coords.longitude;
         this.reverseGeocode( this.lat, this.lon )
          // تعيين الموقع على الخريطة
          this.map.setView([this.lat, this.lon], 13);
  
          // إضافة Marker للموقع الحالي
          if (this.marker) {
            this.marker.setLatLng([this.lat, this.lon]);
          } else {
            this.marker = L.marker([this.lat, this.lon]).addTo(this.map)
          }
        },
        (error) => {
          //alert('Unable to retrieve your location');
        }
      );
    } else {
      //alert('Geolocation is not supported by this browser.');
    }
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
        this.lon = response[0].lon;
        const locationName = response[0].display_name || 'Unknown location';
        this.Location_name = locationName;
        // الانتقال إلى الموقع الذي تم العثور عليه
        this.map.setView([this.lat, this.lon], 13);
        // إضافة Marker
        if (this.marker) {
          this.marker.setLatLng([this.lat, this.lon]).bindPopup(locationName).openPopup();
        } else {
          this.marker = L.marker([this.lat, this.lon]).addTo(this.map).bindPopup(locationName).openPopup();
        }
      } else {
        // alert('No results found for your search.');
      }
    }, (error:any) => {
      console.error('Error in geocoding search:', error);
      // alert('Failed to search location.');
    });
  }
  close(){
    let form ={
      // index:this.data.index,
      lat:this.lat ,
      long:this.lon,
      location:this.Location_name
    }
    console.log(form);
    // this.dialogRef.close(form)
    //this.triggerEvent(form);
  }
  }

//implements OnInit{
//   data:any ;
//   active_btn:boolean=true
//   not_active_btn:boolean=false
//   long:any =  46.738586;
//   lat:any = 24.774265;   
//   locationName:any='';
//   accessToken:any= 'pk.eyJ1Ijoia29yeXdrYSIsImEiOiJja2p1ajdlOWozMnF2MzBtajRvOTVzZDRpIn0.nnlX7TDuZ3zuGkZGr_oA3A'
//   public event: EventEmitter<any> = new EventEmitter();
//   marker: any;
//   map: any;
//   @ViewChild('element') element!:ElementRef ; 
//   constructor( public bsModalRef: BsModalRef,private location: PublicService ) {
//   }

//   ngOnInit(): void {
   
//     this.map = new mapboxgl.Map({
//       container: 'map',
//       accessToken: 'pk.eyJ1Ijoia29yeXdrYSIsImEiOiJja2p1ajdlOWozMnF2MzBtajRvOTVzZDRpIn0.nnlX7TDuZ3zuGkZGr_oA3A',
//       style: 'mapbox://styles/mapbox/streets-v12',
//       center: [this.long, this.lat],
//       zoom: 5,
//       bearing: 17.6,
//       pitch: 5
//     });
 
//     this.map.on('idle',(res:any)=>{
//       this.map.resize()
//     })

//     this.marker= new mapboxgl.Marker().setLngLat([46.738586,24.774265]).addTo(this.map)
//   }

//   ngAfterViewInit(): void {
//   // Add the control to the map.
  
//    this.currentLocation(46.738586,24.774265)
//     // Add the control to the map.
//     const geocoder = new MapboxGeocoder({
//       accessToken:'pk.eyJ1Ijoia29yeXdrYSIsImEiOiJja2p1ajdlOWozMnF2MzBtajRvOTVzZDRpIn0.nnlX7TDuZ3zuGkZGr_oA3A',
//       mapboxgl: mapboxgl,
//       flyTo: {
//         center: [46.738586,24.774265] ,
//         bearing: 0,
//         speed: 0.2, // Make the flying slow.
//         curve:12, // Change the speed at which it zooms out.
//         duration: 3000, // Animate over 12 seconds
//         essential: true  ,
//         easing: function (t:any) {
//           return t;
//         }
//       }
//     });

//    (<HTMLElement>document.getElementById('geocoder')).appendChild(geocoder.onAdd(this.map));

//     geocoder.on('result', (event:any) => {
//       this.selectLocation(event);
//     });
    
//     this.map.on('click', (e:any) => {
//     // console.log("event",e);
//      this.lat = e.lngLat.lat;
//      this.long = e.lngLat.lng;
//      this.marker.setLngLat([e.lngLat.lng,e.lngLat.lat])
//      this.currentLocation(this.long,this.lat)
//     })
//   }
  
//   setMap() {
//     let search=(<HTMLInputElement>document.getElementById('geocoder')).getElementsByTagName('input')
//     search[0].value='' ;
//     if(navigator.geolocation) {
//       navigator.geolocation.getCurrentPosition(position => {
//       //console.log("set position",position);
//       this.lat = position.coords.latitude;
//       this.long = position.coords.longitude;
      
//       this.marker.setLngLat([this.long, this.lat])
//       this.map.setCenter([this.long, this.lat]);
//       this.map.setZoom(10);
    
//         this.location.getLocationName(this.long , this.lat , this.accessToken).subscribe((name:any) => {
//           // timer(400).subscribe((res:any)=>{
//             this.locationName=name.features[0]?.place_name;
//             this.event.emit(this.locationName) ;
//             // this.bsModalRef.hide();
//           //  })
//         })
//       });
//     } 
//   }

//   currentLocation(long:any,lat:any){
//     if(navigator.geolocation) {
//         navigator.geolocation.getCurrentPosition(position => {
//         this.location.getLocationName(long , lat , this.accessToken).subscribe((name:any) => {
//           timer(300).subscribe((res:any)=>{
//             this.locationName=name.features[0]?.place_name || null;
//             //console.log("currentLocation",this.locationName ,name)
//           })
//         })
//       });
//     }
//   }

//   selectLocation(location:any){
//     timer(300).subscribe((res:any)=>{
//       this.locationName = location.result.place_name;
//       this.long = location.result.geometry.coordinates[0];
//       this.lat = location.result.geometry.coordinates[1];
//       this.marker.setLngLat([this.long, this.lat])
//       //console.log("selectLocation",this.locationName)
//   })
   
//   }
  
//   closeMap(){
//     // let form:any ={
//     //   lat:this.lat ,
//     //   long:this.long,
//     //   location:this.locationName
//     // }
//     timer(300).subscribe((res:any)=>{
//       this.event.emit(this.locationName) ; 
//     });
//   }
 
// }

 