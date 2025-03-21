import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class EventEmitterService {

  constructor() { }

  private emitEventCallback: Function = () => {};

  setEmitterCallback(callback: Function) {
    this.emitEventCallback = callback;
  }

  emitEvent(value: any) {
    this.emitEventCallback(value);
  }
}
