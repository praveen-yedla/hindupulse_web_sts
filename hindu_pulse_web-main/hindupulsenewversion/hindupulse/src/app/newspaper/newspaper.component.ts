import { Component } from '@angular/core';
import { NewsService } from '../services/news.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AddSpaceComponent } from '../add-space/add-space.component';
import { AddspacerightComponent } from '../addspaceright/addspaceright.component';
import { PhotoadComponent } from '../photoad/photoad.component';


@Component({
  selector: 'app-newspaper',
  standalone: true,
  imports: [CommonModule,AddSpaceComponent,AddspacerightComponent,PhotoadComponent],
  templateUrl: './newspaper.component.html',
  styleUrl: './newspaper.component.css',
  
})
export class NewspaperComponent {
  
constructor(private newsService: NewsService , private router: Router) {}

currentDate: Date = new Date();
// newscategories:any;
selectedCategoryId: string | null = null;

newsdata:any;
newsdatas:any;
newscategories:any;
subcategoriesdata:any;

ngOnInit(): void { 
  // this.fetchNews(); 
  // this.fetchNewsddddd();
  this.Allnews();
 

  // this.fetchtcategories();
}

// fetchNews(): void {
//   this.newsService.GetLatestNews().subscribe(
//     (data: any) => {
//       this.newsdata = data.result; 
//       console.log('News data11111111111:', this.newsdata);
//     },
//     (error: any) => {
//       console.error('Error fetching news:', error);
//     }
//   );
// }


// fetchNewsddddd(): void {
//   this.newsService.GetLatestNews().subscribe(
//     (data: any) => {
//       this.newsdatas = this.getSingleNewsPerCategory(data.result);
//       console.log('News data:', this.newsdatas);
      
//     },
//     (error: any) => {
//       console.error('Error fetching news:', error);
//     }
//   );
// }

getSingleNewsPerCategory(newsdatas: any): any {
  const singleNewsData: { [key: string]: any[] } = {}; 
  const categories = Object.keys(newsdatas);
  console.log(categories,"IHGUYB")
  categories.forEach(category => {
    if (newsdatas[category].length > 0) {
      singleNewsData[category] = [newsdatas[category][0]]; 
    }
  });
  return singleNewsData;
}

getCategories(): string[] {
  return this.newsdata ? Object.keys(this.newsdata) : [];   
}

getCategorie(): string[] {
  return this.newsdata ?[ Object.keys(this.newsdata)[0]] : [];   
}

onCategoryClick(categoryId: string) {
  console.log('Clicked on category:', categoryId);
  // Navigate to the category page with the selected category
  this.router.navigate(['/worldnews', categoryId]);
}


// fetchtcategories(): void {
//   this.newsService.GetallCategories().subscribe(
//     data => {
//       this.newscategories = data;
//       console.log
//     }
//   );
// }

navigateToCategoryDetail(categoryId: string): void {
  this.selectedCategoryId = categoryId;
  this.router.navigate(['/worldnews', categoryId]);
}


// onCategoryClicks(categoryId: string,subcategory:string): void {
//   this.selectedCategoryId = categoryId;
  
//   // this.selectedname =name;
//   // if (subcategory === "others") {
//   //   this.fetchSubcategories(categoryId);


//   // } 
//   // else {
//   //   this.subcategories = []; 
//   // }
// this.navigateToCategoryDetail(categoryId)
// }


Allnews(): void {
  this.newsService.Getallnews().subscribe(
    (data: any) => {
      this.subcategoriesdata = data.results; 
      console.log('News subcategory:', this.subcategoriesdata);
    },
    (error: any) => {
      console.error('Error fetching news:', error);
    }
  );
}






}
