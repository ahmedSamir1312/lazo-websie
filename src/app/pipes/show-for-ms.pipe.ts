import { Pipe, PipeTransform } from '@angular/core';
import { Observable, of, timer } from 'rxjs';
import { delay, startWith, switchMap } from 'rxjs/operators';

@Pipe({
  name: 'showForMs',
  standalone: true
})
export class ShowForMsPipe implements PipeTransform {

  transform(value: any, ms: number): Observable<any> {
    // Show the item for the specified number of milliseconds
    return of(value).pipe(
      switchMap((val) => of(null).pipe(
        delay(ms) // Wait for the specified delay
      ))
    );


   
  }

}
