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
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { ArticleProfileComponent } from '../article-profile/article-profile.component';
import { NgxSpinnerModule,NgxSpinnerService } from "ngx-spinner";


@Component({
  selector: 'app-add-article',
  standalone: true,
  imports: [CommonModule,AddSpaceComponent,ReactiveFormsModule,NzUploadModule,AddspacerightComponent,PhotoadComponent,
    NgxSpinnerModule
  ],
  templateUrl: './add-article.component.html',
  styleUrl: './add-article.component.css'
})
export class AddArticleComponent {
postForm: FormGroup;
public responsiveHeight: any;
bannerFileList: NzUploadFile[] = [];
formDisabled = false;
displayName = 'Addnews';
newsId?: string;
newsCategoryOptions: { label: string, value: string }[] = [];
authors: any[] = [];
successmsg: string | undefined;
submittedData: any = null;
constructor(
  private fb: FormBuilder,
  private newsService: NewsService,
  private router: Router,
  private authService: AuthService,
  private sanitizer: DomSanitizer,
  public dialog: MatDialog,
  private spinner: NgxSpinnerService
) {
  this.postForm = this.fb.group({
    // user: [this.authService.getUserId()],
    user:localStorage.getItem('user'),

    // name: ['', Validators.required],
    // pdf_location: ['',Validators.required],
    headline:['', Validators.required],
    desc:['', Validators.required],

    author_id: ['', Validators.required],
    category_id: ['', Validators.required],
    date: ['',[
      Validators.required,
      Validators.pattern(/^\d{4}$/) 
    ],],
    image_location: ['',Validators.required],
    article_user: '',
    status: ['PENDING']
    // status: ['SUCCESS']
  });
  this.updateResponsiveHeight();
}

ngOnInit(): void {
  this.fetchAllCategories();
  this.fetchAuthors();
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

isLoading = false; 

// onSubmit(): void {
//   if (this.postForm.valid) {
//     const newsdata = this.postForm.value;
//     console.log(newsdata, 'Submitted Data');


//       this.formDisabled = true;
//       this.isLoading = true; // Start the loader
//       this.newsService.Addarticle(newsdata).subscribe(
//         response => {
//           console.log('Article added successfully', response);
//           this.newsId = response.result._id;
//           this.submittedData = newsdata;
//           this.displayName='submission'
//           // this.resetForm();
//           this.formDisabled = false;
//           this.isLoading = false; // Stop the loader
//         },
//         error => {
//           console.error('Error adding news:', error);
//           if (error.error.error === 'User is not a member') {
//             this.openProfileDialog1();
//           } else if (error.error.error === 'Article user not found') {
//             this.openProfileDialog();
//           }
//           this.formDisabled = false;
//           this.isLoading = false; // Stop the loader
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
    const newsdata = this.postForm.value;
    console.log(newsdata, 'Submitted Data');
    this.spinner.show(); // Show spinner at the start

    this.formDisabled = true;
    this.newsService.Addarticle(newsdata).subscribe(
      response => {
        console.log('Article added successfully', response);
        this.newsId = response.result._id;
        this.submittedData = newsdata;
        this.displayName = 'submission'; // Ensure this shows the submitted data template
        // Reset or change displayName to show the correct template
        this.formDisabled = false;
        this.spinner.hide(); 
      },
      error => {
        console.error('Error adding news:', error);
        this.spinner.hide(); 

        if (error.error.error === 'User is not a member') {
          this.openProfileDialog1();
        } else if (error.error.error === 'Article user not found') {
          this.openProfileDialog();
        }
        this.formDisabled = false;
        this.spinner.hide(); 
      }
    );
  } else {
    console.error('No access token found. Please log in.');
  }
}


  
handleBannerFileRemove(file: any): boolean {
  // Remove the file from the list
  this.bannerFileList = this.bannerFileList.filter(f => f.uid !== file.uid);
  return true;
}

// handleBannerFileChange(info: NzUploadChangeParam): void {
//   this.handleUpload(info, 'bannerImage');
// }

// handleUpload(info: NzUploadChangeParam, formControlName: string): void {
//   const fileList = [...info.fileList];
//   fileList.forEach((file: NzUploadFile) => {
//     this.getBase64(file.originFileObj!, (base64String: string) => {
//       file['base64'] = base64String;
//       this.postForm.patchValue({ image_location: base64String });
//     });
//   });
//   this.postForm.get(formControlName)?.setValue(fileList);
//   this.bannerFileList = fileList;
// }

// getBase64(file: File, callback: (base64String: string) => void): void {
//   const reader = new FileReader();
//   reader.onload = () => {
//     let base64String = reader.result as string;
//     base64String = base64String.split(',')[1];
//     callback(base64String);
//   };
//   reader.readAsDataURL(file);
// }


handleBannerFileChange(info: NzUploadChangeParam): void {
  this.handleUpload(info, 'image_location');
}

handleOrgImageChange(info: NzUploadChangeParam): void {
  if (info.file.status === 'removed') {
    this.postForm.get('image_location')?.reset();
    this.postForm.get('image_location')?.markAsTouched(); // Show validation error
    this.bannerFileList = [];
  } else {
    this.handleUpload(info, 'image_location');
  }
}

handleUpload(info: NzUploadChangeParam, formControlName: string): void {
  const fileList = [...info.fileList];
  const base64List: string[] = []; 

  fileList.forEach((file: NzUploadFile) => {
    this.getBase64(file.originFileObj!, (base64String: string) => {
      base64List.push(base64String); 
      this.postForm.patchValue({ image_location: base64List });
    });
  });

  this.postForm.get(formControlName)?.setValue(fileList);
  if (formControlName === 'image_location') {
    this.bannerFileList = fileList;
  } else if (formControlName === 'image_location') {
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



resetForm(): void {
  // this.bannerFileList = []; 
  this.postForm.reset();
  this.successmsg = undefined;
  this.submittedData = null;
  this.formDisabled = false;
  this.displayName = 'Addnews';
}

pdfSrc: SafeResourceUrl | undefined;
onFileChange(event: Event): void {
  const input = event.target as HTMLInputElement;
  if (input.files && input.files.length > 0) {
    const file = input.files[0];
    const reader = new FileReader();
    reader.onload = () => {
      const base64 = (reader.result as string).split(',')[1];
      this.postForm.patchValue({
        pdf_location: base64
      });
    };
    reader.readAsDataURL(file);
  } else {
    this.postForm.patchValue({
      pdf_location: ''
    });
  }
}

fetchAllCategories(): void {
  this.newsService.articlecategeories().subscribe(
    (res) => {
      if (res && Array.isArray(res)) {
        this.newsCategoryOptions = res.map((category: any) => ({
          label: category.name,
          value: category._id,
        }));
      } else {
        console.error("Invalid response format: missing 'results' array");
      }
    },
    (err) => {
      console.error('Error fetching categories:', err);
    }
  );
}

fetchAuthors(): void {
  this.newsService.getAllAuthorsByAddAuthor().subscribe((data: any) => {
    this.authors = data;
  });
}




// onAuthorChange(event: any): void {
//   const selectedValue = event.target.value;
//   if (selectedValue === 'add_new') {
//     console.log("ppppppppppppppppppppppppppppppppppp",selectedValue)
//     this.openProfileDialog();
//   } else {
//     this.postForm.patchValue({
//       author_id: selectedValue,
//       article_user: selectedValue // Update article_user with the selected author ID
//     });
//   }
// }
// working  
// onAuthorChange(event: any): void {
//   const selectedValue = event.target.value;

//   if (selectedValue === 'add_new') {
//     console.log("Add new author clicked", selectedValue);
    
//     // Reset the form value to ensure the dialog opens again
//     this.postForm.get('author_id')?.reset();
    
//     // You might want to clear other form fields if necessary.
//     this.openProfileDialog();
//   } else {
//     this.postForm.patchValue({
//       author_id: selectedValue,
//       article_user: selectedValue // Update article_user with the selected author ID
//     });
//   }
// }

newAuthorAdded(newAuthor: any): void {
  // Add the new author to the authors list
  this.authors.push(newAuthor);

  // Set the new author as the selected value in the dropdown
  this.postForm.patchValue({
    author_id: newAuthor.id,  // Set the form's author_id field to the new author's ID
    article_user: newAuthor.id // Update article_user with the new author ID
  });

  // Optionally, display a confirmation or message about the newly added author
  console.log('New author added:', newAuthor.name);
}

onAuthorChange(event: any): void {
  const selectedValue = event.target.value;

  if (selectedValue === 'add_new') {
    console.log("Add new author clicked", selectedValue);
    
    // Reset the form value to ensure the dialog opens again
    this.postForm.get('author_id')?.reset();
    
    // Open the dialog to add a new author
    this.openProfileDialog();
  } else {
    this.postForm.patchValue({
      author_id: selectedValue,
      article_user: selectedValue // Update article_user with the selected author ID
    });
  }
}

// article profile box

// openProfileDialog(): void {
//   const dialogRef = this.dialog.open(ArticleProfileComponent);
//   dialogRef.afterClosed().subscribe(result => {
//     if (result && result.id) {
//       console.log('Profile updated successfully', result);
//       // Update both author_id and article_user with the new author ID
//       this.postForm.patchValue({
//         author_id: result.id,
//         article_user: result.id
//       });
//       this.onSubmit(); // Automatically submit the form after adding the new author
//     }
//   });
// }
openProfileDialog(): void {
  const dialogRef = this.dialog.open(ArticleProfileComponent);

  dialogRef.afterClosed().subscribe(result => {
    if (result && result.id) {
      console.log('Profile updated successfully', result);
      
      
      this.postForm.patchValue({
        author_id: result.id,
        article_user: result.id
      });

      this.onSubmit(); 

      this.fetchAuthors(); 
    }
  });
}



// member profile  box

openProfileDialog1(): void {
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


close(){
  // this.displayName = "Addnews";
  // this.postForm.reset();
  // this.bannerFileList = []; 
  this.router.navigate(['articles'])
}

isEditing=false;
edit(data: any, id: string): void {
  this.postForm.patchValue(data);
  this.displayName = 'Addnews'; 
  this.isEditing = true; 
  this.newsId = data._id; 
}

updatedform() {
  this.displayName = 'updatedform';
  this.formDisabled = false; 
}


cancelEdit() {
  this.displayName = 'submission';
  // this.bannerFileList = []; 
}

updateSubmit(): void {
  if (this.postForm.valid && this.newsId) { 
    const updatedNewsData = this.postForm.value;
    console.log(updatedNewsData, 'Updated Data');

    this.spinner.show(); 

      
      this.newsService.editArticle(this.newsId, updatedNewsData).subscribe(
        response => {
          console.log('Article updated successfully', response);
          this.submittedData = updatedNewsData;
          // this.displayName = 'submission';
          // this.formDisabled = false;
          // this.postForm.reset();
          this.spinner.hide(); // Hide spinner on success

          this.router.navigate(['home'])
        },
        error => {
          console.error('Error updating article:', error);
          this.spinner.hide(); // Hide spinner on error

          this.formDisabled = false;
        }
      );
    } else {
      console.error('No access token found. Please log in.');
      this.postForm.markAllAsTouched(); // Highlight invalid fields if any

    }

}





}