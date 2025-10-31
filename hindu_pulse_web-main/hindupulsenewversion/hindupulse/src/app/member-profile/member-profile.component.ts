

import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NewsService } from '../services/news.service'; 
import { AuthService } from '../services/auth.service'; 
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { NzUploadChangeParam, NzUploadFile } from 'ng-zorro-antd/upload';
import { NzUploadModule } from 'ng-zorro-antd/upload';
import { NotificationHelper } from '../common/notification';
import { HostListener} from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Inject } from '@angular/core';
import { NgxSpinnerModule,NgxSpinnerService } from "ngx-spinner";


@Component({
  selector: 'app-member-profile',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, NzUploadModule,NgxSpinnerModule],
  templateUrl: './member-profile.component.html',
  styleUrls: ['./member-profile.component.css']
})
export class MemberProfileComponent implements OnInit {
//   profileForm: FormGroup;
//   selectedFile: File | null = null;
//   user_id: any;
//   userId: any;
//   bannerFileList: NzUploadFile[] = [];
//   public responsiveHeight: any;
//   constructor(
//     private fb: FormBuilder,
//     private route: ActivatedRoute,
//     private newsService: NewsService,
//     private authService: AuthService,
//     private router: Router,
//     private notification:NotificationHelper,
//     public dialogRef: MatDialogRef<MemberProfileComponent>
//   ) {
//     this.profileForm = this.fb.group({
//       // full_name: ['', Validators.required],
//       first_name: ['', Validators.required],
//       last_name: ['', Validators.required],
//       // email: ['', Validators.required],
//       email: ['', [Validators.required, Validators.email]],
//       father_name: ['', Validators.required],
//       profile_pic: ['', Validators.required],
//       contact_number: ['', Validators.required],
//       gender: ['MALE', Validators.required],
//       dob: [],
//       is_member:'true',
//       user : localStorage.getItem('user'),

//     });
//   }
//   contactError: string = ''; // To store error for contact number
//   emailError: string = '';   // To store error for email
//   ngOnInit(): void {
//     this.userId = this.route.snapshot.paramMap.get('id') || this.authService.getUserId();
//     console.log('Route param userId:', this.route.snapshot.paramMap.get('id'));
//     console.log('Stored userId:', this.authService.getUserId());

//     if (this.userId) {
//       this.profileForm.patchValue({ user_id: this.userId });
//     } else {
//       console.error('User ID is missing.');
//     }

//      // Clear serverError when the contact number field changes
//      this.profileForm.get('contact_number')?.valueChanges.subscribe(() => {
//       this.contactError = '';
//     });

//     // Clear emailError when the email field changes
//     this.profileForm.get('email')?.valueChanges.subscribe(() => {
//       this.emailError = '';
//     });
//     // this.updateResponsiveHeight();
//   }

//   onClose(): void {
//     this.dialogRef.close();
//   } 
//    serverError: string = ''; // To store any server error messages

//    isLoading = false; // Add the loading flag
//    onSubmit(): void {
//     if (this.profileForm.valid) {
//       this.isLoading = true; // Start the loader
//       const profileData = new FormData();
//       Object.keys(this.profileForm.value).forEach(key => {
//         profileData.append(key, this.profileForm.value[key]);
//       });

//       const token = this.authService.getToken();
//       this.userId = this.authService.getUserId();

//       if (token) {
//         this.newsService.updateProfile(profileData, token, this.userId).subscribe(
//           response => {
//             console.log('Profile updated successfully', response);
//             this.notification.showSuccessNotification('Submitted successfully', '');
//             this.dialogRef.close(this.profileForm.value);
//             this.isLoading = false; // Stop the loader
//           },
//           error => {
//             this.notification.showErrorNotification('failed')
//             if (error.status === 400 && error.error?.error) {
//               // Check the error message to determine if it applies to contact number or email
//               if (error.error.error.includes('Contact number')) {
//                 this.contactError = error.error.error;
//               } else if (error.error.error.includes('Email')) {
//                 this.emailError = error.error.error;
//               }
//             } else {
//               console.error('Error updating profile', error);
//             }
//             this.isLoading = false; // Stop the loader on error
//           }
//         );
//       } else {
//         console.error('No access token found. Please log in.');
//         this.isLoading = false; // Stop the loader if token is missing
//       }
//     } else {
//       this.profileForm.markAllAsTouched();
//     }
//   }
// // workingxcgdgdgdfgdg
//   // onSubmit(): void {
//   //   if (this.profileForm.valid) {
//   //     const profileData = new FormData();
//   //     Object.keys(this.profileForm.value).forEach(key => {
//   //       profileData.append(key, this.profileForm.value[key]);
//   //     });

//   //     const token = this.authService.getToken();
//   //     this.userId = this.authService.getUserId();

//   //     if (token) {
//   //       this.newsService.updateProfile(profileData, token, this.userId).subscribe(
//   //         response => {
//   //           console.log('Profile updated successfully', response);
//   //           this.dialogRef.close(this.profileForm.value);
//   //         },
//   //         error => {
//   //           if (error.status === 400 && error.error?.error) {
//   //             // Set the serverError message from the backend's error response
//   //             this.serverError = error.error.error;
//   //           } else {
//   //             console.error('Error updating profile', error);
//   //             this.serverError = 'An error occurred. Please try again later.';
//   //           }
//   //         }
//   //       );
//   //     } else {
//   //       console.error('No access token found. Please log in.');
//   //     }
//   //   } else {
//   //     this.profileForm.markAllAsTouched();
//   //   }
//   // }
//   // onSubmit(): void {
//   //   if (this.profileForm.valid) {
//   //     const profileData = new FormData();
//   //     Object.keys(this.profileForm.value).forEach(key => {
//   //       profileData.append(key, this.profileForm.value[key]);
//   //     });

//   //     const token = this.authService.getToken();
//   //     this.userId = this.authService.getUserId();

//   //     if (token) {
//   //       this.newsService.updateProfile(profileData, token, this.userId).subscribe(
//   //         response => {
//   //           console.log('Profile updated successfully', response);
//   //           this.dialogRef.close(this.profileForm.value);
//   //         },
//   //         error => {
//   //           if (error.status === 400 && error.error?.error) {
//   //             // Set the serverError message from the backend's error response
//   //             this.serverError = error.error.error;
//   //           } else {
//   //             console.error('Error updating profile', error);
//   //             this.serverError = 'An error occurred. Please try again later.';
//   //           }
//   //         }
//   //       );
//   //     } else {
//   //       console.error('No access token found. Please log in.');
//   //     }
//   //   } else {
//   //     this.profileForm.markAllAsTouched();
//   //   }
//   // }

//   // onSubmit(): void {
//   //   if (this.profileForm.valid) {
//   //     const profileData = new FormData();
//   //     Object.keys(this.profileForm.value).forEach(key => {
//   //       profileData.append(key, this.profileForm.value[key]);
//   //     });

//   //     const token = this.authService.getToken();
//   //     this.userId = this.authService.getUserId();
//   //     console.log(this.userId, 'fdyuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuu');

//   //     if (token) {
//   //       this.newsService.updateProfile(profileData, token, this.userId).subscribe(
//   //         response => {
//   //           console.log('Profile updated successfully', response);
//   //           // this.router.navigate(['/addnews']);
//   //           this.dialogRef.close(this.profileForm.value); 
//   //         },
//   //         error => {
//   //           console.error('Error updating profile', error);
//   //         }
//   //       );
//   //     } else {
//   //       console.error('No access token found. Please log in.');
//   //     }
//   //   } else {
//   //     this.profileForm.markAllAsTouched();
//   //   }
//   // }

//   handleBannerFileChange(info: NzUploadChangeParam): void {
//     this.handleUpload(info, 'profile_pic');
//   }

//   handleUpload(info: NzUploadChangeParam, formControlName: string): void {
//     const fileList = [...info.fileList];

//     fileList.forEach((file: NzUploadFile) => {
//       this.getBase64(file.originFileObj!, (base64String: string) => {
//         file['base64'] = base64String;
//         this.profileForm.patchValue({ [formControlName]: base64String });
//       });
//     });

//     this.profileForm.get(formControlName)?.setValue(fileList);

//     if (formControlName === 'profile_pic') {
//       this.bannerFileList = fileList;
//     }
//   }

//   getBase64(file: File, callback: (base64String: string) => void): void {
//     const reader = new FileReader();
//     reader.onload = () => {
//       let base64String = reader.result as string;
//       // Extract base64 string without the data URI scheme
//       base64String = base64String.split(',')[1];
//       console.log('Base64 string:', base64String); // Print base64 string
//       callback(base64String);
//     };
//     reader.readAsDataURL(file);
//   }

  
// // @HostListener('window:resize', ['$event'])
// // onResize(event: any) {
// //   this.updateResponsiveHeight();
// // }
// // updateResponsiveHeight() {
// //   const screenHeight = window.innerHeight;
// //   const desiredHeightRatio = 0.9; 
// //   this.responsiveHeight = `${screenHeight * desiredHeightRatio}px`;
// // }

// }




profileForm!: FormGroup;
templeId:any;
bannerFileList: NzUploadFile[] = [];



constructor(
  private userservice: NewsService,
  private fb: FormBuilder,
  private notificationHelper: NotificationHelper, 
  private spinner: NgxSpinnerService,
   
  @Inject(MAT_DIALOG_DATA) public data: any,
  public dialogRef: MatDialogRef<MemberProfileComponent>
) {
  this.templeId = data.templeId; 
}

ngOnInit():void{
  this.initializeForm()
  

}
loginMethod: string = 'email';


initializeForm(): void {
  this.profileForm = this.fb.group({
          full_name: ['', Validators.required],
          surname: ['', Validators.required],
          // email: ['', Validators.required],
          email: ['', [Validators.required, Validators.email]],
          father_name: ['', Validators.required],
          profile_pic: ['', Validators.required],
          contact_number:  ['', [Validators.required, Validators.maxLength(10), Validators.pattern('^[0-9]{10}$')]],
          gender: ['', Validators.required],
          dob: [],
          is_member:'true',
          // user : localStorage.getItem('user'),

    
  });
 
}


onSubmit(): void {   
    const userId = localStorage.getItem('user');      
    const connectdata  = this.profileForm.value; 
    
    if (this.profileForm.invalid) {
      this.profileForm.markAllAsTouched(); 
      return; 
    }

    this.spinner.show();

    this.userservice.memberupdate(connectdata, userId).subscribe(
      response => {
        console.log('Member added successfully:', response);
        this.notificationHelper.showSuccessNotification('Add Member Success', '');
        this.profileForm.reset();
        this.dialogRef.close();
        localStorage.setItem('is_member', 'true')
        this.spinner.hide();
        window.location.reload();

      },
      error => {
        console.error('Error adding member:', error);
        this.profileForm.markAllAsTouched();
        const errorMessage = error?.error?.message || error?.error?.detail || JSON.stringify(error?.error) || 'An error occurred. Please try again.';
        this.notificationHelper.showErrorNotification('Add Member Failed', errorMessage);
        this.spinner.hide();

      }
    );
}



handleBannerFileChange(info: NzUploadChangeParam): void {
  this.handleUpload(info, 'profile_pic');
}

handleUpload(info: NzUploadChangeParam, formControlName: string): void {
  const fileList = [...info.fileList];

  fileList.forEach((file: NzUploadFile) => {
    this.getBase64(file.originFileObj!, (base64String: string) => {
      file['base64'] = base64String;
      this.profileForm.patchValue({ [formControlName]: base64String });
    });
  });

  this.profileForm.get(formControlName)?.setValue(fileList);

  if (formControlName === 'profile_pic') {
    this.bannerFileList = fileList;
  }
}

getBase64(file: File, callback: (base64String: string) => void): void {
  const reader = new FileReader();
  reader.onload = () => {
    let base64String = reader.result as string;
    base64String = base64String.split(',')[1];
    console.log('Base64 string:', base64String); 
    callback(base64String);
  };
  reader.readAsDataURL(file);
}



handleBannerFileRemove(): void {
if (this.bannerFileList.length === 0) {
  this.bannerFileList = [];
}
}



  onClose(): void {
    this.dialogRef.close();
  } 

}
