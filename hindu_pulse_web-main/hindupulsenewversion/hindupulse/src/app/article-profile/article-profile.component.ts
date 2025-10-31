import { Component ,HostListener } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AddSpaceComponent } from '../add-space/add-space.component';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { NewsService } from '../services/news.service';
import { Router,ActivatedRoute } from '@angular/router';
import { NzUploadChangeParam, NzUploadFile } from 'ng-zorro-antd/upload';
import { NzUploadModule } from 'ng-zorro-antd/upload';
import { AddspacerightComponent } from '../addspaceright/addspaceright.component';
import { PhotoadComponent } from '../photoad/photoad.component';
import { AuthService } from '../services/auth.service';
import { MemberProfileComponent } from '../member-profile/member-profile.component';
import { MatDialog } from '@angular/material/dialog';
import { Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { NgxSpinnerModule,NgxSpinnerService } from "ngx-spinner";



@Component({
  selector: 'app-article-profile',
  standalone: true,
  imports: [CommonModule,AddSpaceComponent,ReactiveFormsModule,NzUploadModule,AddspacerightComponent,PhotoadComponent,
    NgxSpinnerModule
  ],

  templateUrl: './article-profile.component.html',
  styleUrl: './article-profile.component.css'
})
export class ArticleProfileComponent {

  postForm: FormGroup;
  successmsg: string | undefined;
  bannerFileList: NzUploadFile[] = [];
  newsCategoryOptions: { label: string, value: string }[] = [];
  subCategoryOptions: { label: string, value: string }[] = [];
  displayName = 'Addnews';
  submittedData: any = null;
  formDisabled = false;
  isEditing=false;
  newsId: any;
  Newsedit: any;
  isEditMode=true; 
  ids:any;
  // disableImageUpload = false;
  LanguageOptions:any[]=[];
  public responsiveHeight: any;

  // profileForm: FormGroup;
  selectedFile: File | null = null;


  constructor(
    private fb: FormBuilder,
    private newsService: NewsService,
    private router: Router,
    private route: ActivatedRoute,
    private authService:AuthService,
    public dialog: MatDialog,
    private spinner: NgxSpinnerService,
    public dialogRef: MatDialogRef<ArticleProfileComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
  ) {
    this.postForm = this.fb.group({
      // _id:[''],
      // user:this.authService.getUserId(),
      name: ['', Validators.required],
      profile_pic: ['',Validators.required],
      email: ['',Validators.required],
      desc: ['', Validators.required],
      status: ['PENDING']
      // status: ['SUCCESS']

    });

    this.updateResponsiveHeight();


    if (data && data.profile) {
      this.postForm.patchValue(data.profile);
    }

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



  

 


  // onSubmit(): void {
  //   if (this.postForm.valid) {
  //     const profileData = this.postForm.value;
  //     console.log(profileData, 'Submitted Data');
      

  //       this.newsService.Addarticleauthor(profileData).subscribe(
  //         response => {
  //           const profileId = response.result.id;
  //           this.dialogRef.close({ id: profileId });
  //           console.log('Profile added successfully', response);
  //           this.formDisabled = false; 
  //         },
  //         error => {
  //           console.error('Error adding author', error);
  //           this.formDisabled = false; 
  //         }
  //       );
  //     } else {
  //       console.error('No access token found. Please log in.');
  //     }
   
  // }


  onSubmit(): void {
    if (!this.postForm.valid) {
      this.postForm.markAllAsTouched();
      // this.notificationHelper.showErrorNotification('Please fill out all required fields.');
      return; 
    }


    if (this.postForm.valid) {
      const profileData = this.postForm.value;
      console.log(profileData, 'Submitted Data');
      this.spinner.show();

      this.formDisabled = true;
  
      this.newsService.Addarticleauthor(profileData).subscribe(
        response => {
          const profileId = response.result.id;
          console.log('Profile added successfully', response);
          this.spinner.hide();

          this.dialogRef.close({ id: profileId });
          
          // // Reset the form or update the state if needed
          // this.displayName = 'submission'; // or use your logic to update display state
          // this.formDisabled = false;
        },
        error => {
          console.error('Error adding author', error);
          this.spinner.hide();

          this.formDisabled = false;
        }
      );
    } else {
      console.error('Form is invalid or no access token found.');
    }
  }
  
  
  
  openProfileDialog(): void {
    const dialogRef = this.dialog.open(MemberProfileComponent, {
    });
    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        console.log('Profile updated successfully', result);
        if (result === 'success') {
        }
      }
    });
  }


  handleOrgImageChange(info: NzUploadChangeParam): void {
    if (info.file.status === 'removed') {
      this.postForm.get('profile_pic')?.reset();
      this.postForm.get('profile_pic')?.markAsTouched(); // Show validation error
      this.bannerFileList = [];
    } else {
      this.handleUpload(info, 'profile_pic');
    }
  }

  handleBannerFileChange(info: NzUploadChangeParam): void {
    this.handleUpload(info, 'profile_pic');
  }

  handleUpload(info: NzUploadChangeParam, formControlName: string): void {
    const fileList = [...info.fileList];
    fileList.forEach((file: NzUploadFile) => {
      this.getBase64(file.originFileObj!, (base64String: string) => {
        file['base64'] = base64String;
        this.postForm.patchValue({ profile_pic: base64String });
      }); 
    });
    this.postForm.get(formControlName)?.setValue(fileList);
    if (formControlName === 'profile_pic') {
      this.bannerFileList = fileList;
    } else if (formControlName === 'profile_pic') {  
      this.bannerFileList = fileList;
    }
  } 

  getBase64(file: File, callback: (base64String: string) => void): void {
    const reader = new FileReader();
    reader.onload = () => {
      let base64String = reader.result as string;
      base64String = base64String.split(',')[1];
      callback(base64String);
    };
    reader.readAsDataURL(file);
  }






  



}