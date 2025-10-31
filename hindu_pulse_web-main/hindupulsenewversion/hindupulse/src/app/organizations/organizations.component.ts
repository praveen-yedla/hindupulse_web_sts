

import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { PhotoadComponent } from '../photoad/photoad.component';
import { AddspacerightComponent } from '../addspaceright/addspaceright.component';
import { NewsService } from '../services/news.service';
import { OutlookserviceService } from '../services/outlookservice.service';

@Component({
  selector: 'app-organizations',
  standalone: true,
  imports: [CommonModule,PhotoadComponent,AddspacerightComponent],
  templateUrl: './organizations.component.html',
  styleUrl: './organizations.component.css'
})
export class OrganizationsComponent {
  organizations: Record<string, any[]> = {}; 
constructor(private outlookservice: OutlookserviceService) { }

  ngOnInit(): void {
   
    this.getorganization();


  }

  getorganization(): void {
    this.outlookservice.getorganization().subscribe(
      (data) => {
        
        const result = data.result;
        delete result.Leader; 
        this.organizations = result; 
        console.log("Filtered Organizations:", this.organizations);
      },
      (error) => {
        console.error('Error fetching organizations:', error);
      }
    );
  }
}
