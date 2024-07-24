import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'search',
  standalone: true
})
export class LocalSearchPipe implements PipeTransform {
  transform(list: any[], filterText: string): any {
    if (list.filter(item => item.search(new RegExp(filterText, 'i')) > -1).length==0) {
      return list=['no result found'];
  } 
  
    return list ? list.filter(item => item.search(new RegExp(filterText, 'i')) > -1) : [];
  }
}
