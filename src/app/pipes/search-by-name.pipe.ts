import { Pipe, PipeTransform } from '@angular/core';
import { AbstractControl, FormArray, FormControl, FormGroup } from '@angular/forms';

@Pipe({
  name: 'searchPipe',
  standalone: true
})
export class SearchByNamePipe implements PipeTransform {
 
  transform(
    controls: AbstractControl[],
    searchString: string,
    key: string
  ): any {
    return controls.filter((control:any) =>
      control.get(key).value.includes(searchString)
    );
  }
}
 