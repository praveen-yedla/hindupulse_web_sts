

import { Component, OnInit, ErrorHandler } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { NewsService } from '../services/news.service';
import { NetworkErrorComponent } from '../network-error/network-error.component';
import { DateFilter } from '../date-filter.enum';
import { CommonModule } from '@angular/common';
import { PhotoadComponent } from '../photoad/photoad.component';
import { NgxSpinnerModule,NgxSpinnerService } from "ngx-spinner";


@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule, NetworkErrorComponent,PhotoadComponent,NgxSpinnerModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
})
export class HomeComponent implements OnInit {

  activeSlideIndex = 0;
  newsdata: any;
  categoryId: any;
  latestNews: any[] = []; 
  displayName = 'news';
  newsdatas: any;
  networkError = false;
  isLoading = true;
  articlesdata: any = {}; 
  latestArticles: any[] = [];
  selectedLanguageId: string | null = null;
  burstnews:any;
  outlookdata: any;
  locationName: any;


  
  constructor(private newsService: NewsService, private router: Router, private errorHandler: ErrorHandler,    private spinner: NgxSpinnerService
  ) {}

  ngOnInit(): void {
    // this.fetchNews();
    this.initCarousel();
    // this.latestnewscategeory();
    this.fetchLatestArticles();

    this.newsService.getLanguage().subscribe((languageId: any) => {
      this.selectedLanguageId = languageId;
      this.latestnewscategeory(languageId); 
      this.fetchNews(languageId);    
      this.fetchgetbystates(languageId);
      this.issued_news(languageId)
    });
  }

  private initCarousel(): void {
    const newsCarouselElement = document.querySelector('#newsCarousel');
    const articlesCarouselElement = document.querySelector('#articlesCarousel');

    if (newsCarouselElement) {
      // @ts-ignore
      new bootstrap.Carousel(newsCarouselElement, {
        interval: 3000,
        ride: 'carousel'
      });
    }

    if (articlesCarouselElement) {
      // @ts-ignore
      new bootstrap.Carousel(articlesCarouselElement, {
        interval: 3000,
        ride: 'carousel'
      });
    }
  }



  fetchNews(languageId: string): void {
    this.spinner.show();
    this.newsService.GetLatestNews(languageId).subscribe(
      (data: any) => {
        this.newsdata = data.result;
        if (this.newsdata.hasOwnProperty('outlook')) {
          delete this.newsdata.outlook;
      }
        console.log('News data:', this.newsdata);
        this.initCarousel();
        this.spinner.hide();
      },
      (error: any) => {
        console.error('Error fetching news:', error);
        this.spinner.hide();
        this.networkError = true;
      }
    );
  }
  
  latestnewscategeory(languageId:any): void {
    this.newsService.GetLatestNews(languageId).subscribe(
      (data: any) => {
        this.newsdatas = this.getSingleNewsPerCategory(data.result);


        this.burstnews = data.result.outlook
        // console.log('News data123456:', this.newsdatas);


          if (this.newsdatas.hasOwnProperty('outlook')) {
              delete this.newsdatas.outlook;
          }



          console.log('News data123456 before modification:', this.newsdatas);

        console.log('outlookdata 123456:', this.outlookdata);
 
        
        this.initCarousel();
        this.isLoading = false;
      },
      (error: any) => {
        console.error('Error fetching news:', error);
        this.isLoading = false;
        this.networkError = true;
        this.errorHandler.handleError(error);
      }
    );
  }

  getSingleNewsPerCategory(newsdatas: any): any {
    const singleNewsData: { [key: string]: any[] } = {}; 
    const categories = Object.keys(newsdatas);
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

  onCategoryClick(categoryId: string) {
    console.log('Clicked on category:', categoryId);
    this.router.navigate(['/worldnews', categoryId], { queryParams: { date: DateFilter } });
  }

  getNewsCount(category: string): number {
    return this.newsdata[category].length;
  }

  fetchLatestArticles(): void {
    this.spinner.show();
    this.newsService.getLatestArticles().subscribe(
      (data: any) => {
        this.latestArticles = data.result.latest_articles;
        console.log('Latest Articles:', this.latestArticles);
        this.processArticles(this.latestArticles);
      this.spinner.hide();      },
      error => {
        console.error('Error fetching latest articles', error);
      this.spinner.show();
      }
    );
  }

  processArticles(articles: any[]): void {
    this.articlesdata = articles.reduce((acc, article) => {
      const category = article.category || 'Uncategorized';
      if (!acc[category]) {
        acc[category] = [];
      }
      acc[category].push(article);
      return acc;
    }, {});
  }

  getArticleCategories(): string[] {
    return Object.keys(this.articlesdata);
  }

  getArticleCount(category: string): number {
    return this.articlesdata[category]?.length || 0;
  }

  handleCardClick() {
    this.router.navigate(['/articles']);
  }


  handleImageError(event: Event) {
    const imgElement = event.target as HTMLImageElement;
    imgElement.src = '../../assets/images/modi1.jpeg';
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



  cardss = [
    {  name: 'Andhra Pradesh', image: 'assets/images/andhra pradesh.jpg' },
    // { name: 'Bihar & Jharkhand', image: 'assets/images/bihar & jharkhand.jpg' },
    { name: 'Jharkhand', image: 'assets/images/jharkand.jpg' },
    { name: 'Bihar', image: 'assets/images/bihar.jpg' },
    { name: 'Chhattisgarh', image: 'assets/images/chattisgarh.jpg' },
    { name: 'Delhi', image: 'assets/images/delhi.jpg' },
    {  name: 'Gujarat', image: 'assets/images/gujarat.jpg' },
    {  name: 'Himachal Pradesh', image: 'assets/images/himachal pradesh.jpg' },
    {  name: 'Haryana', image: 'assets/images/haryana.jpg' },
    {  name: 'Jammu and Kashmir & Ladakh', image: 'assets/images/jammu kashmir.jpg' },
    {  name: 'Karnataka', image: 'assets/images/karnataka.jpg' },
    {  name: 'Kerala', image: 'assets/images/kerala.jpg' },
    { name: 'Madhya Pradesh', image: 'assets/images/madhya pradesh.jpg' },
    // {  name: 'Maharashtra  & Goa', image: 'assets/images/maharastra & goa.jpg' },
    {  name: 'Maharashtra', image: 'assets/images/maharastra & goa.jpg' },
    {  name: 'Goa', image: 'assets/images/goa.jpg' },
    {  name: 'Odisha', image: 'assets/images/orissa.jpg' },
    // {  name: 'Punjab', image: 'assets/images/punjab.jpg' },
    {  name: 'Punjab & chandigarh', image: 'assets/images/punjab.jpg' },
    {  name: 'Rajasthan', image: 'assets/images/rajasthan.jpg' },
    {  name: 'Telangana', image: 'assets/images/telangana.jpg' },
    { name: 'Tamil Nadu', image: 'assets/images/tamil nadu.jpg' },
    {  name: 'Uttar Pradesh', image: 'assets/images/uttar pradesh.jpg' },
    { name: 'Uttarakhand', image: 'assets/images/uttarkhand.jpg' },
    {  name: 'West Bengal', image: 'assets/images/west bengal.jpg' },
    {  name: 'North East States', image: 'assets/images/north east states.jpg' },
    {  name: 'Union Territories', image: 'assets/images/unnionterriorites.jpg' },

    





  ];
  getImageForLocation(location: string): string {
    const card = this.cardss.find((c) => c.name === location);
    return card ? card.image : 'assets/images/default.jpg'; 
  }



  cards:any;
 

  fetchgetbystates(languageId: string): void {
    this.spinner.show();
    this.newsService.getLatestNewsByState(languageId).subscribe({
      next: (data) => {
        this.cards = data;

        this.cards.sort((a: any, b: any) => a.location.localeCompare(b.location));
        this.cards.forEach((card:any) => {
          if (card.location === "Jammu and Kashmir" || card.location === "Ladakh") {
            card.location = "Jammu and Kashmir & Ladakh";
          }
        });

        this.cards.forEach((card:any) => {
          if (card.location === "Punjab" || card.location === "chandigarh") {
            card.location = "Punjab & chandigarh";
          }
        });
        

        this.cards.forEach((card:any) => {
          if (card.location === "Assam" || card.location === "Nagaland" || card.location === "Manipur" ||  card.location === "Tripura" ||  card.location === "Mizoram" || card.location === "Arunachal Pradesh" ||  card.location === "Meghalaya") {
            card.location = "North East States";
          }
        });

        this.cards.forEach((card:any) => {
          if (card.location === "Lakshadweep" || card.location === "Puducherry"|| card.location === "Dadra and Nagar Haveli and Daman and Diu"|| card.location === "Andaman and Nicobar Islands") {
            card.location = "Union Territories";
          }
        });


        this.cards.sort((a: any, b: any) => a.location.localeCompare(b.location));

        // Initialize an array to hold all locations
        // let allLocations: string[] = [];

       
        // this.cards.forEach((card:any) => {
        //   allLocations.push(card.location);
        // });


        // console.log(allLocations,"allLocations");

        // this.locationName = this.cards[0].location
        // console.log("statesssssssssssssssssssssssssss",this.locationName)
        this.spinner.hide();
      },
      error: (error) => {
        console.error('Error fetching latest news:', error);
        this.spinner.hide();
      },
    });
  }
  
//   fetchgetbystates(languageId: string): void {
//     this.spinner.show();
//     this.newsService.getLatestNewsByState(languageId).subscribe({
//       next: (data) => {
//         this.cards = data;

//         // Replace North-East states with "North East States"
//         this.cards.forEach((card: any) => {
//           if (["Assam", "Nagaland", "Manipur", "Tripura", "Mizoram", "Arunachal Pradesh", "Meghalaya"].includes(card.location)) {
//             card.location = "North East States";
//           }
//         });

//         // Sort alphabetically, ensuring "North East States" is positioned correctly
//         this.cards.sort((a: any, b: any) => a.location.localeCompare(b.location));

//         this.spinner.hide();
//       },
//       error: (error) => {
//         console.error('Error fetching latest news:', error);
//         this.spinner.hide();
//       },
//     });
// }

  navigateToLocation(location: string): void {
    
    if (this.selectedLanguageId) {
      this.router.navigate(['/statebylocation'], {
        queryParams: { search: location, language: this.selectedLanguageId }
      });
    } else {
      console.error('Language ID is not available. Please ensure it is set before navigating.');
    }
  }





  issued_news(languageId:any): void {
    this.newsService.GetLatestNews(languageId).subscribe(
      (data: any) => {
        this.newsdatas = this.getSingleNewsPerCategory(data.result);


        this.burstnews = data.result.outlook
        // console.log('News data123456:', this.newsdatas);


          if (this.newsdatas.hasOwnProperty('outlook')) {
              delete this.newsdatas.outlook;
          }



          console.log('News data123456 before modification:', this.newsdatas);

        console.log('outlookdata 123456:', this.newsdatas);
 
        
        this.initCarousel();
        this.isLoading = false;
      },
      (error: any) => {
        console.error('Error fetching news:', error);
        this.isLoading = false;
        this.networkError = true;
        this.errorHandler.handleError(error);
      }
    );
  }

  
  onCategoryClickoutlook(categoryId: string) {
    console.log('Clicked on category:', categoryId);
    this.router.navigate(['/BangladeshStopHate', categoryId], { queryParams: { date: DateFilter } });
  }

getCategoryColor(category: string): string {
  const colorMap: { [key: string]: string } = {
    business: '#3b82f6',
    culture: '#f97316',
    environmental: '#22c55e',
    politics: '#ef4444',
    sports: '#a855f7',
    others: '#6b7280'
  };
  return colorMap[category] || '#374151';
}

getCategoryIcon(category: string): string {
  const iconMap: { [key: string]: string } = {
    Business: 'bi bi-graph-up-arrow',
    Culture: 'bi bi-journal-richtext',
    Environmental: 'bi bi-tree-fill',
    Politics: 'bi bi-bank',
    Sports: 'bi bi-trophy-fill',
    Others: 'bi bi-three-dots'
  };
  return iconMap[category] || 'bi bi-newspaper';
}

}
