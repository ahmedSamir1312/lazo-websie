import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'search',
  standalone: true
})
export class LocalSearchPipe implements PipeTransform {
  transform(list: any[], filterText: string): any {
    if (list.filter(item => item.search(new RegExp(filterText, 'i')) > -1).length==0) {
      if (typeof sessionStorage !== 'undefined') { 
        sessionStorage.setItem('history_pipe','false')
        return list=['no result found'];
      }
      
  } 
  if (typeof sessionStorage !== 'undefined') {  
    sessionStorage.setItem('history_pipe','true')
  }
    return list ? list.filter(item => item.search(new RegExp(filterText, 'i')) > -1) : [];
  }
}
