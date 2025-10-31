import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NewsService } from '../services/news.service'; // Ensure correct import of NewsService
import { SharedService } from '../services/shared.service';
import { MatDialogRef } from '@angular/material/dialog';
import { HttpClient } from '@angular/common/http';
import { NotificationHelper } from '../common/notification';
import { NgxSpinnerModule,NgxSpinnerService } from "ngx-spinner";


@Component({
  selector: 'app-updateprofile',
  standalone: true,
  imports: [CommonModule,ReactiveFormsModule,NgxSpinnerModule],
  templateUrl: './updateprofile.component.html',
  styleUrls: ['./updateprofile.component.css']
})
export class UpdateprofileComponent {


editForm!: FormGroup;
userId: any;
profileImage: string | ArrayBuffer | null = null;
profile_pic: any;

constructor(
  private fb: FormBuilder,
  private userservice: NewsService,
  private router: Router,
  private route: ActivatedRoute,
  private sharedService: SharedService,
  public dialogRef: MatDialogRef<UpdateprofileComponent>,
  private http: HttpClient,
  private notificationHelper: NotificationHelper, 
  private spinner: NgxSpinnerService   

) {}

ngOnInit() {
  this.initializeForm();
  this.getProfileData();
}

initializeForm() {
  this.editForm = this.fb.group({
          full_name: ['', Validators.required],
          surname: ['', Validators.required],
          father_name: ['', Validators.required],
          email: ['', Validators.required],
          contact_number: ['', [Validators.required, Validators.maxLength(10), Validators.pattern('^[0-9]{10}$')]],
          gender: ['', Validators.required],
          profile_pic: ['', Validators.required] 
  });
}




getProfileData() {
  this.userId = localStorage.getItem('user'); 
  this.userservice.Getprofile(this.userId).subscribe(
    (response: any) => {
      const profileData = response[0]; 

      this.editForm.patchValue({
        surname: profileData.surname,
        full_name: profileData.full_name,
        father_name: profileData.father_name,
        email: profileData.email,
        contact_number: profileData.contact_number,
        gender: profileData.gender,
        // profile_pic: profileData.profile_pic, 
      });

      // this.profileImage = profileData.profile_pic;
      this.profile_pic = profileData.profile_pic;
      if (this.profile_pic) {
        this.convertToBase64(this.profile_pic)
          .then(base64 => {
            this.profileImage = base64;
            this.editForm.patchValue({
              profile_pic: base64
            });
          })
          .catch(error => {
            console.error("Error converting to base64:", error);
          });
      }
    },
    (error) => {
      console.error('Error fetching profile data:', error);
    }
  );
}



convertToBase64(url: string): Promise<string | ArrayBuffer | null> {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.onload = () => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        const cleanBase64 = base64String.replace(/^data:(application\/octet-stream|image\/[a-z]+);base64,/, '');
        resolve(cleanBase64);
      };
      reader.onerror = reject;
      reader.readAsDataURL(xhr.response);
    };
    xhr.onerror = reject;
    xhr.open('GET', url);
    xhr.responseType = 'blob';
    xhr.send();
  });
}

// updateProfile() {
//   this.spinner.show();
//   if (this.editForm.valid) {
//     this.userservice.memberupdate(this.editForm.value, this.userId).subscribe(
//       (response: any) => {
//         this.spinner.hide();
//         this.sharedService.getUserProfile();

//         this.router.navigate(['/profile', this.userId]);
//         this.dialogRef.close();
//       },
//       error => {
//         console.log('Failed to update profile!');
//         this.spinner.hide();

//         const errorMessage = error?.error?.message || error?.error?.detail || JSON.stringify(error?.error) || 'An error occurred. Please try again.';
//         this.notificationHelper.showErrorNotification('Add Member Failed', errorMessage);
//       }
//     );
//     this.spinner.hide();

//   }
// }


updateProfile() {
  if (!this.editForm.valid) {
    this.editForm.markAllAsTouched();
    // this.notificationHelper.showErrorNotification('Please fill out all required fields.');
    return; 
  }

  if (this.editForm.valid) {
    // Show spinner before making the update request
    this.spinner.show();

    this.userservice.memberupdate(this.editForm.value, this.userId).subscribe(
      (response: any) => {
        // Hide spinner and proceed with success logic
        this.spinner.hide();
         // Show success notification
        this.notificationHelper.showSuccessNotification('Profile Updated Successfully','');
        this.sharedService.getUserProfile(); // Refresh user profile data

        this.router.navigate(['/profile', this.userId]); // Navigate to profile
        this.dialogRef.close(); // Close the dialog
      },
      error => {
        // Hide spinner and handle the error
        this.spinner.hide();
        console.error('Failed to update profile!', error);

        const errorMessage = 
          error?.error?.message || 
          error?.error?.detail || 
          JSON.stringify(error?.error) || 
          'An error occurred. Please try again.';
        this.notificationHelper.showErrorNotification('Update Member Failed', errorMessage);
      }
    );
  } else {
    // Optionally, handle invalid form scenarios
    this.notificationHelper.showErrorNotification('Invalid Form', 'Please check the form inputs.');
  }
}


onFileChange(event: Event) {
  const input = event.target as HTMLInputElement;
  if (input && input.files && input.files[0]) {
    const file = input.files[0];
    const reader = new FileReader();
    reader.onload = () => {
      const base64StringWithPrefix = reader.result?.toString() || '';
      const base64String = base64StringWithPrefix.split(',')[1];
      this.profileImage = base64String;
      this.editForm.patchValue({
        profile_pic: base64String
      });
    };
    reader.readAsDataURL(file);
  }
}

triggerFileInput() {
  const fileInput = document.getElementById('profile_pic') as HTMLElement;
  fileInput.click();
}
}


