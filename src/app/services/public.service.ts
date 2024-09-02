import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject} from 'rxjs';
import { environment } from '../../environments/environment';
@Injectable({
  providedIn: 'root'
})
export class PublicService {
 
 public homeBanners= new BehaviorSubject<Array<any>>([]);
 public homeCategories= new BehaviorSubject<Array<any>>([]);
 public homeOccasions= new BehaviorSubject<Array<any>>([]);
 
 public homeTopRatedProducts= new BehaviorSubject<Array<any>>([]);
 public homeTopRatedProviders= new BehaviorSubject<Array<any>>([]);
 public homeTopRatedServices= new BehaviorSubject<Array<any>>([]);

 constructor(private http:HttpClient) {}
  Home(){
    return this.http.get(`${environment.endpoint}/home?from_web=${1}`)
  }

  allCategoris() {
    return this.http.get(`${environment.endpoint}/categories`)
  }

  allCities() {
    return this.http.get(`${environment.endpoint}/cities`)
  }

  uploadFiles(files:any){
    const formData:any = new FormData()
     if(files.length!=0) {
       for(let i=0 ; i<files.length ; i++){
         formData.append('files'+'['+i+']' ,files[i])
       }
     }
     return this.http.post(`${environment.endpoint}/upload/files`,formData)
   }

}
