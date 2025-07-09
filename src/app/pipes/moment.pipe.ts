import { Pipe, PipeTransform } from '@angular/core';
import dayjs from 'dayjs';
import advancedFormat from 'dayjs/plugin/advancedFormat';
dayjs.extend(advancedFormat);

@Pipe({
  name: 'moment',
  standalone: true
})
export class MomentPipe implements PipeTransform {

  transform(
    value: string | Date | dayjs.Dayjs,
    format: string = 'MMMM Do YYYY, h:mm:ss a'
  ): string {
    if (!value) return '';
    return dayjs(value).format(format);
  }

}
