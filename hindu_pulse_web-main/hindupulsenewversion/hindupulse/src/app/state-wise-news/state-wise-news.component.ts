import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NewsService } from '../services/news.service';
import { PhotoadComponent } from '../photoad/photoad.component';
import { AddspacerightComponent } from '../addspaceright/addspaceright.component';
import { AddSpaceComponent } from '../add-space/add-space.component';
import { Router } from '@angular/router';
import { StateService } from '../services/state.service';
import { NgxSpinnerModule,NgxSpinnerService } from "ngx-spinner";
import { StatewiseAdsService } from '../services/statewise-ads.service';

@Component({
  selector: 'app-state-wise-news',
  standalone: true,
  imports: [CommonModule,PhotoadComponent,AddSpaceComponent,AddspacerightComponent,NgxSpinnerModule],
  templateUrl: './state-wise-news.component.html',
  styleUrl: './state-wise-news.component.css'
})
export class StateWiseNewsComponent {

  state: any[] = []; 
  selectedLanguageId: any; 
  stateName: any;
  stateData: any;


constructor(private route: ActivatedRoute, private newsService: NewsService,private router:Router,private stateservice:StateService,private spinner: NgxSpinnerService,
  private statewiseAdsService:StatewiseAdsService
) {}

// ngOnInit(): void {
//   this.newsService.getLanguage().subscribe(languageId => {
//     this.selectedLanguageId = languageId;
//     this.route.queryParams.subscribe(params => {
//       const location = params['search'];
//       const language = params['language'] 
//       console.log('Location:', location);
//       console.log('Language:', language);
//       this.fetchStateByLocation(location);
//     });
//   });

//   // this.route.params.subscribe(params => {
//   //   this.stateName = params['search'];  // Extract stateName from the route params
//   //   console.log('State Name:', this.stateName);  // Debugging stateName

//   //   // Fetch state data using the service
//   //   this.stateData = this.statewiseAdsService.getStateData(this.stateName);
//   //   console.log('State Data:', this.stateData);  // Debugging stateData
//   // });

// }

ngOnInit(): void {
  this.newsService.getLanguage().subscribe(languageId => {
    this.selectedLanguageId = languageId;

    this.route.queryParams.subscribe(params => {
      const location = params['search'];  
      const language = params['language'];

      console.log('Location:', location);  
      console.log('Language:', language);
      this.fetchStateByLocation(location);

      
      this.stateName = location;  
      this.stateData = this.statewiseAdsService.getStateData(this.stateName);  
      console.log('State Data:', this.stateData);  
    });
  });
}


fetchStateByLocation(location: string): void {
  this.spinner.show();
  this.stateservice.GetStateNews(location,  this.selectedLanguageId).subscribe(
    (response) => {
      if (response && response.results) {
        this.state = response.results;
        console.log(this.state, 'statenews');
        this.spinner.hide();
      }
    },
    (error) => {
      console.error('Error fetching state news:', error);
      this.spinner.hide();
    }
  );
}

// fetchStateByLocation(location: string): void {
//   this.spinner.show();
//   this.stateservice.GetStateNews(location, this.selectedLanguageId).subscribe(
//     (response) => {
//       if (response && response.results) {
//         this.state = response.results;

//         // If the location is "North East States", modify only the display name
//         this.state.forEach((item: any) => {
//           if (location === "North East States") {
//             item.displayLocation = "North East States";
//           } else {
//             item.displayLocation = item.location; // Keep original location
//           }
//         });

//         console.log(this.state, 'statenews');
//       }
//       this.spinner.hide();
//     },
//     (error) => {
//       console.error('Error fetching state news:', error);
//       this.spinner.hide();
//     }
//   );
// }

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
  const languageId = this.newsService.getLanguage();
 console.log("language",languageId )
  this.router.navigate(
    ['/latestnewsreadmore', news._id], 
    { queryParams: { languageId }, state: { data: news } }
  );
}

}
