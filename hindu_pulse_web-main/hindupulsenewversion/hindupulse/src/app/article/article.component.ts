
import { ActivatedRoute, Router } from '@angular/router';
import { AddSpaceComponent } from '../add-space/add-space.component';
import { CommonModule } from '@angular/common';
import { NewsService } from '../services/news.service';
import { PhotoadComponent } from '../photoad/photoad.component';
import { AddspacerightComponent } from '../addspaceright/addspaceright.component';
import { DateFilter } from '../date-filter.enum';
import { FormsModule } from '@angular/forms'; 
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { Component, OnInit, ElementRef, ViewChild, HostListener ,OnDestroy} from '@angular/core';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
// import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subject, Observable, interval } from 'rxjs';
import { switchMap, finalize, takeUntil } from 'rxjs/operators';
import { PDFDocument } from 'pdf-lib';
import { MatDialog } from '@angular/material/dialog';
import { MemberProfileComponent } from '../member-profile/member-profile.component';
import { LoginComponent } from '../login/login.component';
import { AuthService } from '../services/auth.service';
import * as bootstrap from 'bootstrap';
import { NgxSpinnerModule,NgxSpinnerService } from "ngx-spinner";



import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import { SharedService } from '../shared.service';

@Component({
  selector: 'app-article',
  standalone: true,
  imports: [AddSpaceComponent,CommonModule,PhotoadComponent,AddspacerightComponent,FormsModule,MatSelectModule,MatFormFieldModule,
    NgxSpinnerModule
  ],
  templateUrl: './article.component.html',
  styleUrl: './article.component.css'
})
export class ArticleComponent {

newsList: any[] = [];
filteredArticles: any[] = [];
allAuthors: any[] = [];
categories: any[] = [];
selectedCategory: string = '';
selectedYear: string = '';
selectedAuthor: string = '';
profileId: string = '';

noArticlesMessage: string = '';
public responsiveHeight: any;
articles: any[] = [];
loading: boolean = false;
selectedCategoryName: string | null = null;
totalRecords: number = 0;
page = 1;
pageSize = 6;
totalPages = 0;
authorProfile: any;
years: number[] = [];


private destroy$ = new Subject<void>();
constructor(private newsService: NewsService, private router: Router,public dialog: MatDialog,private authService:AuthService,private sharedservice:SharedService,
  private spinner: NgxSpinnerService

) {
  this.updateResponsiveHeight();
}



ngOnInit(): void {
  this.loadCategories();
  this.loadAllAuthors();  
  this.getArticles();
 
}


@HostListener('window:resize', ['$event'])
onResize(event: any) {
  this.updateResponsiveHeight();
}
updateResponsiveHeight() {
  const screenHeight = window.innerHeight;
  const desiredHeightRatio = 0.8; 
  this.responsiveHeight = `${screenHeight * desiredHeightRatio}px`;
}


loadCategories(): void {
  this.newsService.articlecategeories().subscribe((data: any) => {
    this.categories = data;
    this.categories.sort((a: any, b: any) => a.name.localeCompare(b.name));
  });
}

loadAllAuthors(): void {
  this.newsService.getAllAuthors().subscribe((data: any) => {
    this.allAuthors = data;  
    console.log("getting the all authours",this.allAuthors)
  });
}





ngOnDestroy(): void {
  this.destroy$.next();
  this.destroy$.complete();
}






updatePageNumbers(): void {
  this.pageNumbers = Array.from({ length: this.totalPages }, (_, i) => i + 1);
}

onPageChange(newPage: number): void {
  if (newPage < 1 || newPage > this.totalPages) {
    return; 
  }
  this.page = newPage;
  this.getArticles();
}
pageNumbers: number[] = [];

onCategoryChange(): void {
  this.getArticles();
}




onYearInput(event: Event): void {
  const input = event.target as HTMLInputElement;
  let value = input.value;

  if (value.length > 4) {
    value = value.slice(0, 4);
    input.value = value;
  }

  this.selectedYear = value;

  if (value.length === 4) {
    this.getArticles();
  } else if (value.length === 0) {
    this.getArticles();
  }
}


filterByAuthor(authorId: string): void {
  this.selectedAuthor = authorId || '';  
 
  if (authorId) {
    
    this.getArticles();
    this.newsService.authorprofilegetbyid(authorId).subscribe(
      (data: any) => {
        this.authorProfile = data;
        this.getArticles();
        console.log(this.authorProfile, "Author Profile Data");
        
      },
      (error) => {
        console.error('Error fetching author profile:', error);
      }
    ); 
  } else {
   
    this.getArticles();
    this.authorProfile = '';  
  }
}






readMore(news: any): void {

     this.router.navigate(['articlereadmore', news._id], { state: { data: news } });

}




navigateTo(route: string): void {

  const isMemberIn = localStorage.getItem("is_member") === "true"; 
  let userId = this.authService.getCurrentUser();
    if (userId == undefined || userId == null) {
      this.authService.showLoginModal()
      return;
    }
  
  if (isMemberIn) {
    this.router.navigate([route]);
  } else {
    
    this.newsService.showMemberModal();
  }
}



getFirstLetter(name: string): string {
  return name.charAt(0).toUpperCase();
}

getNewsImageSrc(news: any): string {

  if (news.image_location && news.image_location.length > 0) {
    return news.image_location;
  }
 
  else if (news.category_id && news.category_id.profile_pic) {
    return news.category_id.profile_pic;
  }

  else {
    return '../../assets/images/modi.jpg';
  }
}


onCategorySelect(category: any) {
  this.selectedCategory = category._id;
  this.selectedCategoryName = category.name; 
  this.onCategoryChange(); 
}
getArticles(): void {
  
  if (this.page < 1 || this.page > this.totalPages) {
    console.error('Invalid page number, resetting to valid page.');
    this.page = Math.max(1, Math.min(this.page, this.totalPages)); 
  }

  // this.loading = true;
  this.spinner.show();

  const year = this.selectedYear ? this.selectedYear.toString() : null;
  const categoryId = this.selectedCategory;
  const authorId = this.selectedAuthor;

  this.newsService.getArticles(year, categoryId, authorId, this.page, this.pageSize).subscribe(
    data => {
   
      this.totalPages = Math.ceil(data.total_count / this.pageSize);

      this.articles = data.results.map((news: any) => {
        // if (news.pdf_location) {
        //   news.pdfUrl = this.convertBase64ToPdfWithBackground(news.pdf_location);
        // }

        const visitedNews = this.newsService.visitedNews.find(item => item._id === news._id);
        return {
          ...news,
          visited: visitedNews ? visitedNews.visited : false
        };
      });

      this.filteredArticles = this.articles;
      this.noArticlesMessage = this.articles.length === 0 ? 'No articles available for the selected filters.' : '';

      if (this.articles.length > 0) {
        this.updatePageNumbers();
      }

      // this.loading = false;
      this.spinner.hide();

    },
    error => {
      console.error('Error fetching articles', error);

 
      if (error.status === 404 || error.detail === 'Invalid page.') {
        console.log('Invalid page requested, adjusting page number.');
        this.page = Math.max(1, this.page - 1); 
        this.getArticles(); 
      }

      // this.loading = false;
      this.spinner.hide();

    }
  );
}

handleImageError(event: Event) {
  const imgElement = event.target as HTMLImageElement;
  imgElement.src = '../../assets/images/modi1.jpeg';
}




}
