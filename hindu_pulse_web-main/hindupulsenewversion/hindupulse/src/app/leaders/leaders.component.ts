// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-leaders',
//   standalone: true,
//   imports: [],
//   templateUrl: './leaders.component.html',
//   styleUrl: './leaders.component.css'
// })
// export class LeadersComponent {

// }
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { PhotoadComponent } from '../photoad/photoad.component';
import { AddspacerightComponent } from '../addspaceright/addspaceright.component';
import { NewsService } from '../services/news.service';
import { OutlookserviceService } from '../services/outlookservice.service';

@Component({
  selector: 'app-leaders',
  standalone: true,
  imports: [CommonModule,PhotoadComponent,AddspacerightComponent],
  templateUrl: './leaders.component.html',
  styleUrl: './leaders.component.css'
})
export class LeadersComponent {
constructor(private outlookservice: OutlookserviceService) { }
leaders: any[] = [];
  ngOnInit(): void {
   
    this.getLeaders();


  }

  getLeaders(): void {
    this.outlookservice.getorganization().subscribe(
      (data) => {
        this.leaders = [
          ...data.result.Leader,
         
        ];
        console.log("Organizations Data: ", this.leaders);
      },
      (error) => {
        console.error('Error fetching organizations:', error);
      }
    );
  }
  
}
