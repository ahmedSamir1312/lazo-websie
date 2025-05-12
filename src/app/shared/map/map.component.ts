import { Component ,ElementRef,EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BsModalRef,  ModalModule } from 'ngx-bootstrap/modal';
import { HttpClient, HttpClientJsonpModule, HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { GoogleMap, GoogleMapsModule } from '@angular/google-maps';
 
@Component({
  selector: 'map',
  standalone: true,
  imports: [CommonModule ,TranslateModule,ModalModule ,FormsModule , ReactiveFormsModule , HttpClientModule, HttpClientJsonpModule,  GoogleMapsModule],
  templateUrl: './map.component.html',
  styleUrl: './map.component.scss'
})
 
export class MapComponent implements OnInit{
  data:any;
  @Output() dataReturned = new EventEmitter<string>(); 

  @ViewChild('googleMap', { static: false }) map!: GoogleMap;
  @ViewChild('searchBoxInput', { static: true }) searchBoxInput!: ElementRef;
 @Output() event  = new EventEmitter<any>();
 @Output() addressEvent  = new EventEmitter<any>();
  public apiLoaded:boolean = false;
  public address:any='';
  public position:any;
 
  markerPositions:google.maps.LatLngLiteral[]=[] ;
  markerOptions: google.maps.MarkerOptions = { draggable: true };
  options:google.maps.MapOptions = { 
    center: { lat: 24.7136, lng: 46.6753 }, // Riyadh Coordinates
    zoom: 8,
    disableDefaultUI: false, 
  };
 
  constructor(private http:HttpClient , public modalRef: BsModalRef) {
    this.loadGoogleMapsAPI();
  }

  ngOnInit(): void {
  }
  
  ngAfterViewInit() {
   
    
    if(this.data?.location) {
      this.address=this.data.location;
      const lat=Number(this.data.latlong.split(',')[0]);
      const lng=Number(this.data.latlong.split(',')[1]);
      this.position={lat:lat,lng:lng}
      this.markerPositions[0]={lat:lat,lng:lng} ;  
      this.options.center={lat ,lng };
      this.options.zoom = 4;
    }
  }

  loadGoogleMapsAPI(): void {
    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=AIzaSyD9ayilZc7hM7sMmdx_MSDzSrms92KFttQ&libraries=places`; //AIzaSyDkp06MnfahObyCPRlGcKB480Pf2FUkPeA
    script.async = true;
    script.defer = true;
    script.onload = () => {
      this.apiLoaded = true;
    };
    document.body.appendChild(script);
  }

  addMarker(event: google.maps.MapMouseEvent): void {
    if (event.latLng) {
      this.position=event.latLng.toJSON();  // this.position.lat // this.position.lng
      const clickedLocation = event.latLng.toJSON();
      this.markerPositions[0]=(event.latLng.toJSON());
      this.getLocationName(clickedLocation)
    } 
  } 

  getLocationName(latLng: google.maps.LatLngLiteral): void {
    const geocoder  = new google.maps.Geocoder();
    if (!geocoder) {
      return;
    }
 
    geocoder.geocode({ location: latLng }).then((response) => {
      if (response.results[0]) {
        this.address=response.results[0].formatted_address
        ///////////////
        const addressComponents = response.results[0].address_components;
        const isInRiyadh = addressComponents.some(component => {
          const typeMatch = component.types.includes("locality") || component.types.includes("administrative_area_level_1");
          const nameMatch =
            component.long_name.includes("Riyadh") ||
            component.long_name.includes("الرياض");
    
          return typeMatch && nameMatch;

        });
        if (isInRiyadh) {
          let form ={
            lat:this.position.lat ,
            long:this.position.lng,
            location:this.address
          }
          this.event.emit(form) ;
          console.log("in city")
        } else {
          this.address='Sorry! We currently deliver in Riyadh only. Stay tuned for more cities soon!';
          console.log("in city")
        }
        ///////////////
     
      
      } 
    }).catch((error) => {
      // console.error('Geocoder failed due to: ' + error);
    });


//  const cityCenter = new google.maps.LatLng(24.7136, 46.6753); // الرياض مثلاً
//   const radius = 10000; // نصف القطر بالمتر (10 كم مثلاً)

//   const cityCircle = new google.maps.Circle({
//     center: cityCenter,
//     radius: radius
//   });

//   const testPoint = new google.maps.LatLng(this.position.lat,this.position.lng);

//   const isInside = cityCircle.getBounds()?.contains(testPoint);

//   console.log('النقطة جوا المدينة؟', isInside);

  }

  reverseGeocode(lat: number, lng: number) { // get address by lat and lng
    const url = `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json&addressdetails=1`;
    this.http.get(url).subscribe((response: any) => {
    this.markerPositions[0]={ lat, lng } ;  
    this.map.panTo({ lat, lng });
    this.map.zoom = 4;
    this.address=response.display_name
    this.position={lat:lat,lng:lng}
    //console.log(this.position);
    
    let form ={
      lat: lat ,
      long: lng,
      location:this.address
    }
    this.modalRef.content = form
    
    this.event.emit(form) ;
 
    }, (error:any) => {
     // console.error('Error in geocoding:', error);
    });
  }
  
  locateUser() { // current user location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
      this.reverseGeocode(position.coords.latitude, position.coords.longitude)
    },
    (error) => {
       //alert('Unable to retrieve your location');
    });
    } else {
    //alert('Geolocation is not supported by this browser.');
    }
  }
 
  initializeSearchBox() { // search
    this.address='';
    const inputElement = this.searchBoxInput.nativeElement;
    const searchBox = new google.maps.places.SearchBox(inputElement);
    searchBox.addListener('places_changed', () => {
    const places = searchBox.getPlaces();
      if (places && places.length > 0) {
        const place = places[0]; 
        const latLng = place.geometry?.location;
 
        if (latLng) {
          const latLngLiteral = latLng.toJSON(); // تحويل إلى LatLngLiteral
          const lat = latLngLiteral.lat;
          const lng = latLngLiteral.lng;
          this.reverseGeocode(lat , lng )
        }
      }
    });
  }

  sendAddress() {
    let form = {
      lat: this.position.lat,
      long: this.position.lng,
      location: this.address
    };
    this.addressEvent.emit(form)
    this.event.emit(form) ;
    // console.log("DSDSAD",form)
    this.modalRef.content = form;
   // حفظ البيانات داخل المودالlog
  // console.log(this.modalRef.content);
  
  //  setTimeout(() => {
  //   if (this.modalRef) {
  //    // console.log(this.modalRef);
  //     this.modalRef.hide();  // إغلاق المودال
  //   }
  // }, 1000);
  }
  
}
