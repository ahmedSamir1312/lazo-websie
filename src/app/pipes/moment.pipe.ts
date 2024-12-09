import { Pipe, PipeTransform } from '@angular/core';
import moment from 'moment';
@Pipe({
  name: 'moment',
  standalone: true
})
export class MomentPipe implements PipeTransform {

  transform(value: string | Date | moment.Moment, format: string = 'MMMM Do YYYY, h:mm:ss a'): string {
    if (!value) return '';
    return moment(value).format(format);
  }

}
