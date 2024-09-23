import { Component, ElementRef, EventEmitter, OnInit, ViewChild } from '@angular/core';
 
import * as mapboxgl from 'mapbox-gl';
// import MapboxGeocoder from '@mapbox/mapbox-gl-geocoder';
import { timer } from 'rxjs';
import { CommonModule } from '@angular/common';
import { PublicService } from '../../services/public.service';
// import MapboxGeocoder from '@mapbox/mapbox-gl-geocoder';
import { BsModalRef, ModalModule } from 'ngx-bootstrap/modal';
import MapboxGeocoder from '@mapbox/mapbox-gl-geocoder';
 
 
@Component({
  selector: 'app-map',
  standalone: true,
  imports: [CommonModule ,ModalModule],
  templateUrl: './map.component.html',
  styleUrl: './map.component.scss'
})
export class MapComponent implements OnInit{
  data:any ;
  showSpinner:boolean=true;
  active_btn:boolean=true
  not_active_btn:boolean=false
  long:any =  46.738586;
  lat:any = 24.774265;   
  locationName:any='';
  accessToken:any= 'pk.eyJ1Ijoia29yeXdrYSIsImEiOiJja2p1ajdlOWozMnF2MzBtajRvOTVzZDRpIn0.nnlX7TDuZ3zuGkZGr_oA3A'
  public event: EventEmitter<any> = new EventEmitter();
  marker: any;
  map: any;
  @ViewChild('element') element!:ElementRef ; 
  constructor( public bsModalRef: BsModalRef,private location: PublicService ) {
  }

  ngOnInit(): void {
   
    this.map = new mapboxgl.Map({
      container: 'map',
      accessToken: 'pk.eyJ1Ijoia29yeXdrYSIsImEiOiJja2p1ajdlOWozMnF2MzBtajRvOTVzZDRpIn0.nnlX7TDuZ3zuGkZGr_oA3A',
      style: 'mapbox://styles/mapbox/streets-v12',
      center: [this.long, this.lat],
      zoom: 5,
      bearing: 17.6,
      pitch: 5
    });
 
    this.map.on('idle',(res:any)=>{
      this.map.resize()
    })

    this.marker= new mapboxgl.Marker().setLngLat([46.738586,24.774265]).addTo(this.map)
  }

  ngAfterViewInit(): void {
  // Add the control to the map.
  
   this.currentLocation(46.738586,24.774265)
    // Add the control to the map.
    const geocoder = new MapboxGeocoder({
      accessToken: 'pk.eyJ1Ijoia29yeXdrYSIsImEiOiJja2p1ajdlOWozMnF2MzBtajRvOTVzZDRpIn0.nnlX7TDuZ3zuGkZGr_oA3A',
      mapboxgl: mapboxgl,
      flyTo: {
        center: [46.738586,24.774265] ,
        bearing: 0,
        speed: 0.2, // Make the flying slow.
        curve:12, // Change the speed at which it zooms out.
        duration: 3000, // Animate over 12 seconds
        essential: true  ,
        easing: function (t:any) {
          return t;
        }
      }
    });

   (<HTMLElement>document.getElementById('geocoder')).appendChild(geocoder.onAdd(this.map));

    geocoder.on('result', (event:any) => {
      this.selectLocation(event);
    });
    
    this.map.on('click', (e:any) => {
     console.log("event",e);
     this.lat = e.lngLat.lat;
     this.long = e.lngLat.lng;
     this.marker.setLngLat([e.lngLat.lng,e.lngLat.lat])
     this.currentLocation(this.long,this.lat)
    })
  }
 
 
  set() {
    let search=(<HTMLInputElement>document.getElementById('geocoder')).getElementsByTagName('input')
    search[0].value='' ;
    if(navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(position => {
      console.log("set position",position);
      this.lat = position.coords.latitude;
      this.long = position.coords.longitude;
      
      this.marker.setLngLat([this.long, this.lat])
      this.map.setCenter([this.long, this.lat]);
      this.map.setZoom(10);
    
        this.location.getLocationName(this.long , this.lat , this.accessToken).subscribe((name:any) => {
          this.showSpinner=true;
          timer(200).subscribe((res:any)=>{
            this.locationName=name.features[0]?.place_name;
            this.showSpinner=false
          })
        })
      });
    } 
  }

  currentLocation(long:any,lat:any){
    if(navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(position => {
        this.location.getLocationName(long , lat , this.accessToken).subscribe((name:any) => {
          this.showSpinner=true;
          timer(300).subscribe((res:any)=>{
            this.locationName=name.features[0]?.place_name || 'No result for selected longitude and latitude ';
            console.log("currentLocation",this.locationName ,name)
            this.showSpinner=false;
          })
        })
      });
    }
  }

  selectLocation(location:any){
    this.showSpinner=true;
    timer(300).subscribe((res:any)=>{
    this.showSpinner=false;
    this.locationName = location.result.place_name;
    this.long = location.result.geometry.coordinates[0];
    this.lat = location.result.geometry.coordinates[1];
    this.marker.setLngLat([this.long, this.lat])
    console.log("selectLocation",this.locationName)
  })
   
  }

  
  close(){
    let form ={
      lat:this.lat ,
      long:this.long,
      location:this.locationName
    }
    this.event.emit(form) ;
  }
 
  }

 