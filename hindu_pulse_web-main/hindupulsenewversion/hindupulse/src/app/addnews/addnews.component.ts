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
import { NotificationHelper } from '../common/notification';
import { NgxSpinnerModule,NgxSpinnerService } from "ngx-spinner";
@Component({
  selector: 'app-addnews',
  standalone: true,
  imports: [CommonModule,AddSpaceComponent,ReactiveFormsModule,NzUploadModule,AddspacerightComponent,PhotoadComponent,
    NgxSpinnerModule],
  templateUrl: './addnews.component.html',
  styleUrl: './addnews.component.css'
})
export class AddnewsComponent {





  
  postForm: FormGroup;
  successmsg: string | undefined;
  bannerFileList: NzUploadFile[] = [];
  newsCategoryOptions: { label: string, value: string }[] = [];
  subCategoryOptions: { label: string, value: string }[] = [];
  combinedCategoryOptions: any[] = [];
  subcategoryToCategoryMap: { [key: string]: string } = {}; // Mapping subcategory to category
  displayName = 'Addnews';
  submittedData: any = null;
  formDisabled = false;
  isEditing=false;
  newsId: any;
  Newsedit: any;
  isEditMode=true; 
  ids:any;

  LanguageOptions:any[]=[];
  public responsiveHeight: any;

  selectedFile: File | null = null;


  constructor(
    private fb: FormBuilder,
    private newsService: NewsService,
    private router: Router,private notification:NotificationHelper,
    private route: ActivatedRoute,
    private authService:AuthService,
    public dialog: MatDialog,
    private spinner: NgxSpinnerService

  ) {
    this.postForm = this.fb.group({
      // _id:[''],
      // user:this.authService.getUserId(),
      user:localStorage.getItem('user'),

      headline: ['', Validators.required],
      short_desc: ['',Validators.required],
      created_at: [{ value: '', disabled: true }],
      desc: ['', Validators.required],
      posted_by: [''],
      location: ['', Validators.required],
      image_location: ['', Validators.required],
      category_id: ['',Validators.required],
   
      news_sub_category_id:[''],
      other_category_id:[ ''],
      published_at: [''],
      status: 'PENDING',
      // status: 'SUCCESS',
      // language_id:['', Validators.required],


      // language: ['88aff31a-23c4-11ef-85c8-00e04ca50182', Validators.required], 
      language: ['ENGLISH', Validators.required], 


      
    });

    this.updateResponsiveHeight();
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


  ngOnInit(): void {
    this.fetchAllCategories();
    this.fetchAllsubCategories();
    // this.getAllLanguages();
    const currentDate = new Date().toISOString().substring(0, 10);
    this.postForm.get('created_at')?.setValue(currentDate);
    this.postForm.get('published_at')?.setValue(currentDate);
    if (this.isEditMode && this.newsId) {
      this.loadNewsDetails(this.newsId);
    }
  }
  



  loadNewsDetails(ids: string): void {
    this.newsService.GetNewsId(ids).subscribe(
      data => {
        this.postForm.patchValue(data);
        this.newsId = ids; 
      },
      error => {
        console.error('Error loading news details:', error); 
        
      }
    );
  }
  



fetchAllCategories(): void {
  this.newsService.GetallCategories().subscribe(
    (res) => {
      if (res && Array.isArray(res)) {
        const categories = res.map((category: any) => ({
          label: category.name,
          value: category._id
        }));
        this.newsService.GetallsubCategories().subscribe(
          (subRes) => {
            if (subRes && Array.isArray(subRes.results)) {
              const subCategories = subRes.results.map((subcategory: any) => {
                this.subcategoryToCategoryMap[subcategory._id] = subcategory.category; // Map subcategory to category
                return {
                  label: `${subcategory.name}`,
                  value: subcategory._id,
                  isSubcategory: true 
                };
              });
              this.combinedCategoryOptions = [...categories, ...subCategories];
            } else {
              console.error("Invalid response format: missing 'results' array");
            }
          },
          (err) => {
            console.error(err);
          }
        );
      } else {
        console.error("Invalid response format: missing 'results' array");
      }
    },
    (err) => {
      console.error(err);
    }
  );
}




  fetchAllsubCategories(): void {
    this.newsService.GetallsubCategories().subscribe(
      (res) => {
        if (res && Array.isArray(res.results)) {
          this.subCategoryOptions = res.results.map((subcategory: any) => ({
            label: subcategory.name,
            value: subcategory._id
          }));
        } else {
          console.error("Invalid response format: missing 'results' array");
        }
      },
      (err) => {
        console.log(err);
      }
    );
  }

  getCategoryName(categoryId: string): string {
    const category = this.newsCategoryOptions.find(c => c.value === categoryId);
    return category ? category.label : 'Unknown Category';
  }

  

 
  isLoading = false; 


  // onSubmit(): void {
  //   if (!this.postForm.valid) {
  //     this.postForm.markAllAsTouched();
  //     this.notification.showErrorNotification('Please fill out all required fields.');
  //     return; 
  //   }
  //   if (this.postForm.valid) {
  //     const token = localStorage.getItem('token');  
  
  //     if (token) {
  //       this.isLoading = true;
  //       const formValue = { ...this.postForm.value };
  //       const selectedCategory = formValue.category_id;
  //       const selectedCategoryOption = this.combinedCategoryOptions.find(option => option.value === selectedCategory);
        
  //       if (selectedCategoryOption?.isSubcategory) {
  //         formValue.news_sub_category_id = selectedCategory;
  //         formValue.category_id = this.subcategoryToCategoryMap[selectedCategory];
  //       } else {
  //         formValue.news_sub_category_id = '';
  //       }
  // this.spinner.show();
  //       this.formDisabled = true;
  //       this.newsService.addnews(formValue).subscribe(
  //         response => {
  //           this.notification.showSuccessNotification('Submitted successfully', '');
  //           console.log('News added successfully', response);
  //           this.newsId = response.result._id;
  //           this.submittedData = formValue;
  //           this.displayName = 'submission';
  //           this.formDisabled = false;
  //           this.spinner.hide(); // Hide spinner on success

  //         },
  //         error => {
  //           console.error('Error adding news', error);
  //           this.spinner.hide(); // Hide spinner on success

  //           if (error.error.error === 'User is not a member') {
  //             this.openProfileDialog();
  //           }

  //         }
  //       );
  //     } else {
  //       console.error('No access token found. Please log in.');
  //       this.spinner.hide(); // Hide spinner on success
  //       this.router.navigate(['/login']); 
  //     }
  //   }
  // }
  onSubmit(): void {
    if (!this.postForm.valid) {
      this.postForm.markAllAsTouched();
      // Show a notification for validation errors
      this.notification.showErrorNotification('Please fill out all required fields.');
      return;
    }
  
    if (this.postForm.valid) {
      const token = localStorage.getItem('token'); // Ensure token is available
  
      if (token) {
        this.isLoading = true;
        const formValue = { ...this.postForm.value };
        const selectedCategory = formValue.category_id;
        const selectedCategoryOption = this.combinedCategoryOptions.find(option => option.value === selectedCategory);
  
        if (selectedCategoryOption?.isSubcategory) {
          formValue.news_sub_category_id = selectedCategory;
          formValue.category_id = this.subcategoryToCategoryMap[selectedCategory];
        } else {
          formValue.news_sub_category_id = '';
        }
  
        this.spinner.show();
        this.formDisabled = true;
  
        this.newsService.addnews(formValue).subscribe(
          response => {
            this.notification.showSuccessNotification('Submitted successfully', '');
            console.log('News added successfully', response);
            this.newsId = response.result._id;
            this.submittedData = formValue;
            this.displayName = 'submission';
            this.formDisabled = false;
            this.spinner.hide(); // Hide spinner on success
          },
          error => {
            console.error('Error adding news', error);
            this.spinner.hide(); // Hide spinner on error
            this.formDisabled = false;
  
            // Check for specific error message
            if (error.error.error === 'User is not a member') {
              this.openProfileDialog();
            } else if (error.error.error === 'You cannot upload more than three images') {
              this.notification.showErrorNotification(error.error.error);
            } else {
              this.notification.showErrorNotification('An unexpected error occurred.');
            }
          }
        );
      } else {
        console.error('No access token found. Please log in.');
        this.spinner.hide(); // Hide spinner on error
        this.router.navigate(['/login']);
      }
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



  getCategoryLabelById(categoryId: string): string | undefined {
    const category = this.newsCategoryOptions.find(c => c.value === categoryId);
    return category ? category.label : undefined;
  }
  
  onCategoryChange(event: any): void {
    const selectedCategory = event.target.value;
    const selectedCategoryOption = this.combinedCategoryOptions.find(option => option.value === selectedCategory);
    
    if (selectedCategoryOption?.isSubcategory) {
      this.postForm.get('other_category_id')?.clearValidators();
      this.postForm.get('other_category_id')?.updateValueAndValidity();
      this.postForm.get('news_sub_category_id')?.setValue(selectedCategory);
    } else {
      this.postForm.get('news_sub_category_id')?.setValue('');
      this.postForm.get('other_category_id')?.clearValidators();
      this.postForm.get('other_category_id')?.updateValueAndValidity();
    }

    console.log('Selected Category Option:', selectedCategoryOption);
  }

  selectedCategoryLabel: string | undefined;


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



  edit(data: any, id: string): void {
    this.postForm.patchValue(data);
    this.displayName = 'Addnews'; 
    this.isEditing = true; 
    this.newsId = data._id; 
  }


  updateSubmit(): void {
    console.log('Updating news with ID:', this.newsId);
    if (this.postForm.valid && this.newsId) {
        const formValue = { ...this.postForm.value };
        const selectedCategory = formValue.category_id;
        const selectedCategoryOption = this.combinedCategoryOptions.find(option => option.value === selectedCategory);
        
        if (selectedCategoryOption?.isSubcategory) {
            formValue.news_sub_category_id = selectedCategory;
            formValue.category_id = this.subcategoryToCategoryMap[selectedCategory]; 
        } else {
            formValue.news_sub_category_id = '';
        }
        this.spinner.show(); // Show spinner at the start of the update process

        this.newsService.editNews(this.newsId, formValue).subscribe(
            (response) => {
                console.log("News updated successfully", response);
                this.successmsg = "News updated successfully";
                this.notification.showSuccessNotification('Updated successfully', '');

                this.submittedData = formValue;
                // this.displayName = "submission";
                this.router.navigate(['home'])
                this.spinner.hide(); // Hide spinner on success

                // this.formDisabled = true; 
                // this.postForm.reset();
            },
            (error) => {
                console.error("Error updating news", error);
                this.spinner.hide(); // Hide spinner on error

            }
        );
    } else {  
        console.error('Invalid newsId or form not valid', this.newsId, this.postForm);
        this.postForm.markAllAsTouched(); 
    }
}


  updatedform() {
    this.displayName = 'updatedform';
    this.formDisabled = false; 
  }

  cancelEdit() {
    this.displayName = 'submission';
    this.bannerFileList = []; 
    
    
  }

  resetForm(): void {
    this.postForm.reset();
    this.successmsg = undefined;
    this.submittedData = null; 
    this.formDisabled = false; 
    this.displayName = 'Addnews'; 
  }
  

  close(){
    // this.displayName = "Addnews";
    this.router.navigate(['home'])
    this.postForm.reset();
  }
  
  handleBannerFileRemove(file: any): boolean {
    // Remove the file from the list
    this.bannerFileList = this.bannerFileList.filter(f => f.uid !== file.uid);
    return true;
  }
  
  // getAllLanguages(): void {
  //   console.log("fetch");
  //   this.newsService.Getalllanguages().subscribe(
  //     (res) => {
  //       if (Array.isArray(res)) {
  //         res.forEach((language: any) => {
  //           this.LanguageOptions.push({
  //             label: language.name,
  //             value: language._id
  //           });
  //         }); 
  //         console.log(this.LanguageOptions, "Language Options");
  //       } else {
  //         console.error("Invalid response format: not an array");
  //       }
  //     },
  //     (err) => {
  //       console.error("Error fetching languages:", err);
  //     }
  //   );
  // }

  languages = [
    { code: 'en', name: 'English' },
    // { code: 'hi', name: 'Hindi' },
    // { code: 'te', name: 'Telugu' }
  ];

  onLanguageChange(event: Event) {
    const selectedLanguageCode = (event.target as HTMLSelectElement).value;
    // You can use a service to change the language or store it in localStorage
    console.log('Selected language code:', selectedLanguageCode);
  }


}

