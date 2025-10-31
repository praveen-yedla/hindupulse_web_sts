import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SharedService {




  private triggerlikeanddislike = new Subject<void>();

  triggerlikeanddislike$ = this.triggerlikeanddislike.asObservable(); 

  fetchloadComments() { 
    this.triggerlikeanddislike.next();
  }


  private triggerProfileUpdate = new Subject<void>();

  triggerProfileUpdate$ = this.triggerProfileUpdate.asObservable();

  fetchProfileUpdate() {
    this.triggerProfileUpdate.next();
  }
  constructor() { }
}

