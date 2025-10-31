
import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SharedService {

  private triggerFetchprofileData = new Subject<void>();


  triggerFetchprofileData$ = this.triggerFetchprofileData.asObservable(); 


  constructor() {
    // Emit automatically when the service is initialized
    this.triggerFetchprofileData.next();
  }

  getUserProfile() { 
    this.triggerFetchprofileData.next();
  }



  
}
