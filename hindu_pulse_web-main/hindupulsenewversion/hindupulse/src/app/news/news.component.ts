

import { Component ,HostListener} from '@angular/core';
import { ActivatedRoute,ParamMap, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AddSpaceComponent } from '../add-space/add-space.component';
import { NewsService } from '../services/news.service';
import { AddspacerightComponent } from '../addspaceright/addspaceright.component';
import { PhotoadComponent } from '../photoad/photoad.component';
import { DateFilter } from '../date-filter.enum';
import { FormsModule } from '@angular/forms'; 
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { NgxSpinnerModule,NgxSpinnerService } from "ngx-spinner";
import { CategeoryService } from '../services/categeory.service';




@Component({
  selector: 'app-news',
  standalone: true,
  imports: [CommonModule,RouterModule,AddSpaceComponent,AddspacerightComponent,PhotoadComponent,FormsModule,NgxSpinnerModule],
  templateUrl: './news.component.html',
  styleUrl: './news.component.css'
})
export class NewsComponent {
  selectedLanguageId: any;
 
  category:any;
  categoryId : any;
  subCategoryId:any;
  newsdata: any;
  newscategories:any;
  selectedCategoryId: string | null = null;
  selectedSubCategoryId:string |null = null;
  news: any[] = [];
  selectedFilter: DateFilter = DateFilter.Today; 
  dateFilters = Object.values(DateFilter);
  selectedDate: string = '';
  i: number = 0;
  public DateFilter = DateFilter;
  page: number = 1;
  pageSize:any;
  totalItems: number = 0; 
loading: boolean = false;
public responsiveHeight: any;

minDate: string = '';
maxDate: string = '';
categories: any[] = [];
mergedContent: any = { images: [], videos: [] };


constructor(private newsService :NewsService, private route:ActivatedRoute,private router:Router,  private spinner: NgxSpinnerService,
  private categoryService:CategeoryService
){}



ngOnInit(): void {
  
  this.route.queryParams.subscribe(params => {
    this.category = params['category'];
  });
  this.route.paramMap.subscribe((params: ParamMap) => {
    this.categoryId = params.get('id');
      this.loadnewsByCategory(this.categoryId);
      console.log("aaaaaaaaaaaaaaaaaaaaaaaaa",this.categoryId)
      this.fetchSubcategorie(this.categoryId);
      this.fetchNews();
  });
  this.selectedFilter = this.newsService.getSelectedFilter();
  this.selectedDate = this.newsService.getSelectedDate();

  this.newsService.selectedFilter$.subscribe(filter => {
    this.selectedFilter = filter;
  });

  this.newsService.selectedDate$.subscribe(date => {
    this.selectedDate = date;
  });



  if (this.selectedFilter !== DateFilter.DatePicker || this.selectedDate) {
    this.fetchNews();
    this.loadnewsByCategory(this.selectedCategoryId);
    this.fetchSubcategorie(this.categoryId);

  }

  this.updateResponsiveHeight();
  this.newsService.getLanguage().subscribe(languageId => {
    this.selectedLanguageId = languageId; 
    console.log('Selected Language ID:', this.selectedLanguageId);
    this.fetchNewswithqueryparams(); 
    this.fetchNews();
  });



  const today = new Date();
  this.maxDate = this.formatDate(today);

  // Set the min date to 3 months ago
  today.setMonth(today.getMonth() - 3);
  this.minDate = this.formatDate(today);





  this.route.paramMap.subscribe((params) => {
    const id = params.get('id');
    if (id) {
      this.category = this.categoryService.getCategoryById(id);
    }
  });


  // this.route.paramMap.subscribe((params) => {
  //   const id = params.get('id');
  //   if (id) {
  //     this.selectedCategory = this.categoryService.getCategoryById(id); // Fetch the selected category

  //     if (this.selectedCategory) {
  //       // Merge content from the selected category and its subcategories
  //       this.mergedContent.images = [...(this.selectedCategory.images || [])];
  //       this.mergedContent.videos = [...(this.selectedCategory.video1 || [])];

  //       const subcategories = this.categoryService.getSubcategoriesByParentId(id);
  //       for (const subcat of subcategories) {
  //         this.mergedContent.images.push(...(subcat.images || []));
  //         this.mergedContent.videos.push(...(subcat.video1 || []));
  //       }
  //     }
  //   }
  // });



}

selectedCategory: any = null;

onFilterChange(filter: DateFilter) {
  this.spinner.show();
  this.newsService.setSelectedFilter(filter);
  if (filter !== DateFilter.DatePicker) {
    this.newsService.setSelectedDate('');
    if (this.selectedCategoryId) {
      this.loadnewsByCategoryWithQueryparmas(this.selectedCategoryId);
    } else {
      this.fetchNewswithqueryparams();
    }
  }else {
this.spinner.hide();  }
}

onDateChange() {
  if (this.selectedFilter === DateFilter.DatePicker && this.selectedDate) {
    if (this.selectedCategoryId) {
      this.loadnewsByCategoryWithQueryparmas(this.selectedCategoryId);
    } else {
      this.fetchNewswithqueryparams();
    }
  }
}


formatDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are 0-indexed
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}




@HostListener('window:resize', ['$event'])
onResize(event: any) {
  this.updateResponsiveHeight();
}
updateResponsiveHeight() {
  const screenHeight = window.innerHeight;
  const desiredHeightRatio = 0.9; 
  this.responsiveHeight = `${screenHeight * desiredHeightRatio}px`;
}

  fetchNewswithqueryparams() {
    this.spinner.show();
    const { selectedFilter, selectedDate, categoryId, subCategoryId, selectedLanguageId, page, pageSize } = this;
    this.newsService.getNewsByDatewithqueryparams(selectedFilter, selectedDate, categoryId, subCategoryId, selectedLanguageId, page, pageSize).subscribe(data => {
      this.newsdata = data.results.map((news: any) => {
        const visitedNews = this.newsService.visitedNews.find(item => item._id === news._id);
        return {
          ...news,
          visited: visitedNews ? visitedNews.visited : false
        };
      });
      this.groupNewsByDate(this.newsdata);

      console.log("Updated news data: ", this.newsdata); // Log after update
      this.spinner.hide();
    }, error => {
      console.error('Error fetching news', error);
      this.spinner.hide();
    });
  }

fetchNews() {
  // this.loading = true;
  this.spinner.show();
  const { selectedFilter, selectedDate, categoryId, subCategoryId,selectedLanguageId, page, pageSize } = this;
  this.newsService.getNewsByDate(selectedFilter,selectedDate, categoryId, subCategoryId, selectedLanguageId,  page, pageSize ).subscribe(data => {
    this.newsdata = data.results.map((news: any) => {
      console.log('mmmmmmmmmmmmmmmmmmmmmmmmmmmm', this.newsdata)
      const visitedNews = this.newsService.visitedNews.find(item => item._id === news._id);
      return {
        ...news,
        visited: visitedNews ? visitedNews.visited : false
      };
    });
        this.groupNewsByDate(this.newsdata);  // 👈 Group by date

    this.spinner.hide();
  }, error => {
    console.error('Error fetching news', error);
    
    this.spinner.hide();
  });
}


get groupedNewsKeys(): string[] {
  return Object.keys(this.groupedNews || {});
}


onPageChange(newPage: number) {
  this.page = newPage;
  this.fetchNews();
}

fetchSubcategorie(id : any): void {
  this.spinner.show();

  this.newsService.GetSubCategories(id).subscribe(
    data => {
      this.newscategories = data.results;
      this.spinner.hide();

      this.newscategories.sort((a: any, b: any) => a.name.localeCompare(b.name));
    }
  );
  this.spinner.hide();

}

fetchSubcategories(): void {
  this.spinner.show();
  this.newsService.GetallsubCategories().subscribe(
    data => {
      this.newscategories = data.results;
      this.spinner.hide();
      console.log(this.newscategories,'jhjhjhjhjhjhjhjhjhjhjhjhjhjhjhjhjhjhjhjhjhjhjhjhjhd')
    }
  );
  this.spinner.hide();
}


navigateToCategoryDetail(categoryId: string): void {
  this.selectedCategoryId = categoryId;
  this.newsService.resetFilters();
  this.spinner.show();
  if (this.selectedCategoryId === this.categoryId) {
    this.fetchSubcategories();
    console.log("adfghjkl", this.fetchSubcategories)
  }
  
  this.loadnewsByCategory(this.selectedCategoryId);

  

}


groupedNews: { [key: string]: any[] } = {};
groupNewsByDate(newsList: any[]) {
  this.groupedNews = {};

  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);

  newsList.forEach(news => {
    const newsDate = new Date(news.created_at);
    const newsDay = newsDate.toDateString();

    let key = '';

    if (newsDay === today.toDateString()) {
      key = 'Today';
    } else if (newsDay === yesterday.toDateString()) {
      key = 'Yesterday';
    } else {
      key = newsDate.toLocaleDateString('en-US', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      });
    }

    if (!this.groupedNews[key]) {
      this.groupedNews[key] = [];
    }
    this.groupedNews[key].push(news);
  });
}

// loadnewsByCategory(selectedCategoryId: any) {
//   this.spinner.show();

//   console.log("selectedcategoryid",this.selectedCategoryId)
//   const { selectedFilter, selectedDate,selectedLanguageId,page,pageSize} = this;
//   this.newsService.getothersubCategoryData(selectedFilter, selectedDate, selectedCategoryId,selectedLanguageId, page, pageSize).subscribe(data => {                        
//     this.newsdata = data.results.map((news: any) => {
//       console.log('zzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzz',this.newsdata)
//       const visitedNews = this.newsService.visitedNews.find(item => item._id === news._id);
//       return {
//         ...news,
//         visited: visitedNews ? visitedNews.visited : false
//       };
//     });
//   });
//   this.spinner.hide();
// }


// loadnewsByCategory(selectedCategoryId: any) {
//   this.spinner.show();  // Show the spinner before initiating the API call

//   console.log("selectedcategoryid", this.selectedCategoryId);
//   const { selectedFilter, selectedDate, selectedLanguageId, page, pageSize } = this;

//   this.newsService.getothersubCategoryData(selectedFilter, selectedDate, selectedCategoryId, selectedLanguageId, page, pageSize).subscribe(
//     data => {
//       // When data is fetched, update the news data
//       this.newsdata = data.results.map((news: any) => {
//         console.log('zzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzz', this.newsdata);
//         const visitedNews = this.newsService.visitedNews.find(item => item._id === news._id);
//         return {
//           ...news,
//           visited: visitedNews ? visitedNews.visited : false
//         };
//       });
      
//       // Hide the spinner after the data is fetched
//       this.spinner.hide();
//     },
//     error => {
//       // Handle any errors and hide the spinner in case of failure
//       console.error('Error loading news', error);
//       this.spinner.hide();
//     }
//   );
// }


subcategorynamedisplay:any;
loadnewsByCategory(selectedCategoryId: any) {
  this.spinner.show();  // Show the spinner before initiating the API call
this.subcategorynamedisplay = null;
  console.log("selectedcategoryid", this.selectedCategoryId);
  const { selectedFilter, selectedDate, selectedLanguageId, page, pageSize } = this;

  this.newsService.getothersubCategoryData(selectedFilter, selectedDate, selectedCategoryId, selectedLanguageId, page, pageSize).subscribe(
    data => {
      // When data is fetched, update the news data
      this.newsdata = data.results.map((news: any) => {
        console.log('Fetched news data:', news);
        
        // Ensure you're accessing the correct property for the subcategory name
        const subCategoryName = news.news_sub_category_id ? news.news_sub_category_id.name : null;
        this.subcategorynamedisplay = subCategoryName;

        console.log("Subcategory Name: ", this.subcategorynamedisplay);
   
        const visitedNews = this.newsService.visitedNews.find(item => item._id === news._id);
        return {
          ...news,
          visited: visitedNews ? visitedNews.visited : false
        };
      });
            this.groupNewsByDate(this.newsdata);

      // Hide the spinner after the data is fetched
      this.spinner.hide();
    },
    error => {
      // Handle any errors and hide the spinner in case of failure
      console.error('Error loading news', error);
      this.spinner.hide();
    }
  );
}

loadnewsByCategoryWithQueryparmas(selectedCategoryId: any) {
  this.spinner.show();
  console.log("selectedcategoryid",this.selectedCategoryId)
  const { selectedFilter, selectedDate,selectedLanguageId,page,pageSize} = this;


  this.newsService.getothersubCategoryDatawithqueryparams(selectedFilter, selectedDate, selectedCategoryId, selectedLanguageId,page, pageSize).subscribe(data => {                        
    this.newsdata = data.results.map((news: any) => {
      console.log('zzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzz',this.newsdata)
      const visitedNews = this.newsService.visitedNews.find(item => item._id === news._id);
      return {
        ...news,
        visited: visitedNews ? visitedNews.visited : false
      };
    });
    this.groupNewsByDate(this.newsdata);

    this.spinner.hide();
  },
  (err) => { // Handle errors
    console.error("Error loading news by category:", err);
    this.spinner.hide(); // Ensure the spinner is hidden even on error
  });
 

}



onPageChange1(newPage1: number) {
  this.page = newPage1;
  this.loadnewsByCategory(this.selectedCategoryId);
}




readMore(news: any): void {
  news.showContent = !news.showContent;
  const visitedNews = this.newsService.visitedNews.find(item => item._id === news._id);
  if (visitedNews) {
    visitedNews.visited = true;
  } else {
    this.newsService.visitedNews.push({ _id: news._id, visited: true });
  }
  const languageId = this.newsService.getLanguage();
 console.log("language",languageId )
  this.router.navigate(
    ['/latestnewsreadmore', news._id], 
    { queryParams: { languageId }, state: { data: news } }
  );
}

handleImageError(event: Event) {
  const imgElement = event.target as HTMLImageElement;
  imgElement.src = '../../assets/images/modi1.jpeg';
}

}
