import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { NewsService } from '../services/news.service';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NzUploadFile } from 'ng-zorro-antd/upload';
import { NzUploadChangeParam } from 'ng-zorro-antd/upload';
import {  ElementRef, Renderer2 } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { FormBuilder } from '@angular/forms';
import { NotificationHelper } from '../common/notification';
import { MatDialog } from '@angular/material/dialog';
import {  Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { UpdateprofileComponent } from '../updateprofile/updateprofile.component';
import { SharedService } from '../services/shared.service';
import { Subscription } from 'rxjs';
import { NgxSpinnerModule,NgxSpinnerService } from "ngx-spinner";



@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule,FormsModule,ReactiveFormsModule,NgxSpinnerModule],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent {



private subscription: Subscription = new Subscription();


user: any = [];
Organizations:any;
trainingdata:any;
eventdata:any;
news: any[] = [];
articles: any[] = [];

constructor(private  newsservice: NewsService,private router:Router,private dialog:MatDialog, private sharedService:SharedService,private spinner: NgxSpinnerService

) { }

ngOnInit(): void {
  this.subscription.add(
    this.sharedService.triggerFetchprofileData$.subscribe(() => {
      this.getUserProfile();
    })
  );
  
  this.getUserProfile();
}

ngOnDestroy(): void {
  this.subscription.unsubscribe();
}




getUserProfile(): void {
  const userId = localStorage.getItem('user');
  if (!userId) {
    console.error('User ID not found in localStorage.');
    return;
  }

  this.spinner.show();
  this.newsservice.Getprofile(userId).subscribe({
    next: (data: any) => {
      if (data && data.length > 0) {
        this.user = data[0];
        this.news = this.user.news || []; 
        this.articles = this.user.articles || [];
        console.log("uuuuuuuuuuuuuuuuuuuuuuuuuu",this.news) 
      } else {
        console.warn('No user data returned from API.');
      }
    },
    error: (error) => {
      console.error('Error fetching user data:', error);
    },
    complete: () => {
      this.spinner.hide();
    }
  });
}



openmemberDialog(): void {
  console.log('sssssssssss');
  const dialogRef = this.dialog.open(UpdateprofileComponent, {
    data: { displayName: 'updateprofile' },
    autoFocus: false,
    backdropClass: 'dialog-backdrop',
  });

  dialogRef.afterClosed().subscribe(() => {
  });
}

navigatenews(_id:any){
  this.router.navigate(["latestnewsreadmore",_id])

}

navigatearticle(_id:any){
  this.router.navigate(["articlereadmore",_id])

}
}
