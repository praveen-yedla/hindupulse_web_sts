import { Component } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { NewsService } from '../services/news.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css'
})
export class FooterComponent {

  // constructor(private router: Router) { }

   newscategories:any;
  selectedCategoryId: string | null = null;
  sidebarOpen: boolean = false;
  constructor(
    
    // private homeservice: HomeserviceService,
    private router: Router,
    // private authenticationService:AuthenticationService,
    private dialog: MatDialog,
    private fb:FormBuilder,
    private route:ActivatedRoute,  
    // private templeservice:TempleserviceService ,
    private newsservice:NewsService,
    ) {
     
      
     }

  ngOnInit(): void {
    this.fetchCategories();
   
  }


navigatetovisionmission(){
  this.router.navigate(["vision/mision"]).then(() => {
      console.log("Navigation successful");
      window.scrollTo({ top: 0, behavior: 'smooth' }); 
    })
    .catch(error => console.error("Navigation failed:", error));
}





aboutus(){
  this.router.navigate(["aboutus"]).then(() => {
      console.log("Navigation successful");
      window.scrollTo({ top: 0, behavior: 'smooth' }); 
    })
    .catch(error => console.error("Navigation failed:", error));
}

fetchCategories(): void {
    this.newsservice.GetallCategories().subscribe((data: any[]) => { 

      const othersIndex = data.findIndex((category: any) => category.name === 'others'); 
      

      if (othersIndex !== -1 && othersIndex !== data.length - 1) {
        const othersCategory = data.splice(othersIndex, 1)[0]; 
        data.push(othersCategory); 
      }
  
      this.newscategories = data; 
      this.newscategories = data.filter(category => category.name !== 'outlook');

    });
  }
  onCategoryClick(categoryId: string,subcategory:string): void {
    this.selectedCategoryId = categoryId;
    this.newsservice.resetFilters(); 

  this.navigateToCategoryDetail(categoryId)
  }


   toggleSidebar(): void {
    this.sidebarOpen = !this.sidebarOpen;
  }

    navigateToCategoryDetail(categoryId: string): void {
    this.selectedCategoryId = categoryId;
    this.router.navigate(['/worldnews', categoryId]);
  }

}
