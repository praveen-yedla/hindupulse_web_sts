import { CommonModule } from '@angular/common';
import { Component, HostListener } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NewsService } from '../services/news.service';
import { FormsModule } from '@angular/forms';
import { PhotoadComponent } from '../photoad/photoad.component';
import { AddSpaceComponent } from '../add-space/add-space.component';
import { AddspacerightComponent } from '../addspaceright/addspaceright.component';
import { Router } from '@angular/router';
import { NgxSpinnerModule,NgxSpinnerService } from "ngx-spinner";


@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule,FormsModule,PhotoadComponent,AddSpaceComponent,AddspacerightComponent,NgxSpinnerModule],
  templateUrl: './search.component.html',
  styleUrl: './search.component.css'
})
export class SearchComponent {
 
 
  searchQuery: string = '';
  newsResults: any[] = [];
  // stateData:any;
  constructor(private route: ActivatedRoute, private newsService: NewsService,public router: Router,private spinner: NgxSpinnerService) {}



  selectedLanguageId: string = ''; 

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.searchQuery = params['query'];
    
  
      this.newsService.getLanguage().subscribe((languageId: any) => {
        this.selectedLanguageId = languageId;  
        this.fetchNews();  
      });
    });

  }
  
  fetchNews(): void {
    if (this.searchQuery.trim()) {
      this.spinner.show();
      this.newsService.searchNews(this.searchQuery, this.selectedLanguageId).subscribe(  // Use `this.selectedLanguageId`
        (response) => {
          this.spinner.hide();
          if (Array.isArray(response)) {
            this.newsResults = response;
          } else if (response.results && Array.isArray(response.results)) {
            this.newsResults = response.results;
          } else {
            console.error('Unexpected API response format:', response);
          }
        },
        (error) => {
          this.spinner.hide();
          console.error('Error fetching news:', error);
        }
      );
    }
  }
  

  // loading: boolean = false;

  handleImageError(event: Event) {
    const imgElement = event.target as HTMLImageElement;
    imgElement.src = '../../assets/images/modi1.jpeg';
  }
  

  
readMore(news: any): void {
  news.showContent = !news.showContent;
  const visitedNews = this.newsService.visitedNews.find(item => item._id === news._id);
  if (visitedNews) {
    visitedNews.visited = true;
  } else {
    this.newsService.visitedNews.push({ _id: news._id, visited: true });
  }
  this.router.navigate(['/latestnewsreadmore', news._id], { state: { data: news } });
}


}

