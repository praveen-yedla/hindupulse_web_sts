import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CategeoryService {

  constructor() { }


  categories = [
    {
      _id: '3379eb89-23c4-11ef-9d45-00e04ca50182',
      name: 'business',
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
    {
      _id: '440ef648-23c4-11ef-9938-00e04ca50182',
      name: 'culture',
      priority_order: 2,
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
    {
      _id: '0311f327-f5a0-4cfb-97b1-062228baeb2a',
      name: 'environmental',
      priority_order: 3,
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
    {
      _id: '272feca5-23c4-11ef-bcdf-00e04ca50182',
      name: 'politics',
      priority_order: 4,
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
    {
      _id: '3f1eab6d-23c4-11ef-9845-00e04ca50182',
      name: 'sports',
      priority_order: 5,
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
    {
      _id: '65d0478d-23c4-11ef-b0e6-00e04ca50182',
      name: 'others',
      priority_order: 6,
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








// getCategories() {
//   return this.categories;
// }



// getCategoryById(id: string) {
//   return this.categories.find((category) => category._id === id);
// }


// getSubcategoriesByParentId(parentId: string) {
//   return this.categories.filter((category) => category.parent_id === parentId);
// }

// selectedCategory: any = null;
// mergedContent: any = { images: [], videos: [] };

// selectCategory(category: any) {
//   this.selectedCategory = category;

//   // Merge parent category's and subcategories' images and videos
//   this.mergedContent.images = [...category.images];
//   this.mergedContent.videos = [...category.video1];

//   const subcategories = this.categories.filter(
//     (cat) => cat.parent_id === category._id
//   );

//   for (const subcat of subcategories) {
//     this.mergedContent.images.push(...(subcat.images || []));
//     this.mergedContent.videos.push(...(subcat.video1 || []));
//   }
// }
// }


