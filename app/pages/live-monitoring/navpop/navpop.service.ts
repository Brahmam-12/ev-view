import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class NavpopService {
  currentDevice = new BehaviorSubject<string>(null);

  constructor() { 
    
  }

}
