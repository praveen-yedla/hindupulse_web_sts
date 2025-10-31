import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class OutlookAdsService {

  constructor() { }

  
  categories = [
    {
      _id: 'b2e34aab-c191-11ef-850e-00e04ca50182',
      name: '#BangladeshStopHate',
      priority_order: 1,
      images: [
        'assets/images/Untitled.png',
        'assets/images/home_ad.jpg',
      ],
      video1:[
        'assets/images/save plastic video.mp4'
      ],
      images1: [
        'assets/images/ads_dummy.png',
        'assets/images/modiposter.jpg',
        
      ],
      video:[
        'assets/images/temple1_sound.mp4'
      ]
    },
  ];

  getCategories() {
    return this.categories;
  }

  getCategoryById(id: string) {
    return this.categories.find((category) => category._id === id);
  }

}
