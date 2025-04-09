import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'ceil',
  standalone: true
})
export class CeilPipe implements PipeTransform {

  transform(value: any): number {
    return Math.ceil(Number(value));
  }
}
