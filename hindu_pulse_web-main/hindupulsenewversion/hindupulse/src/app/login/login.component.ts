import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, Validators,FormGroup ,FormArray} from '@angular/forms';
import { Router } from '@angular/router';
import { NewsService } from '../services/news.service';
import { FormsModule } from '@angular/forms'; 
import { AuthService } from '../services/auth.service';
import { NzFormModule } from 'ng-zorro-antd/form';
import { FormControl, NonNullableFormBuilder, ReactiveFormsModule, } from '@angular/forms';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzButtonModule } from 'ng-zorro-antd/button';

import { catchError } from 'rxjs/operators';
import { of } from 'rxjs';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { NotificationHelper } from '../common/notification';
import { NgxSpinnerModule,NgxSpinnerService } from "ngx-spinner";





@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule,FormsModule,ReactiveFormsModule,NzFormModule,NzInputModule,NzButtonModule,NgxSpinnerModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {


  displayName: string = 'register';
  registrationForm: any;
  otpForm: any;
  error = '';
  loginForm: any;
  errorMessage: any;
  registeredUsername: string = '';   
  countdown: number=0;
  isDisabled = false;
  successMessage: string | null = null;




  constructor(
    private router: Router,
    private newsservice: NewsService,
    private authservice: AuthService,
    private formBuilder: FormBuilder,
    private notification:NotificationHelper,
    private fb: NonNullableFormBuilder,private authService: AuthService,
    public dialogRef: MatDialogRef<LoginComponent>,
    private spinner: NgxSpinnerService,

    @Inject(MAT_DIALOG_DATA) public data: any
   )     {

    this.registrationForm = this.fb.group({
      // username: ['', Validators.required],
      username: [
        '',
        [
          Validators.required,
          // Validators.pattern(/^[a-zA-Z0-9._%+-]+@gmail\.com$/) 
          // Validators.pattern(/^(?:\d{10}|[a-zA-Z0-9._%+-]+@gmail\.com)$/) 
          Validators.pattern(/^(?:\d{10}|[a-zA-Z0-9._%+-]+@(gmail\.com|yahoo\.com))$/)

          // Validators.pattern(/^\d{10}$/) // This ensures the username is exactly 10 digits
        ]
      ]
      
    });

    this.otpForm = this.fb.group({
      // verification_otp: ['', Validators.required],
      verification_otp: [
        '',
        [
          Validators.required,
          Validators.pattern(/^\d{4}$/) 
        ]
      ]
    });

  }

  ngOnInit(): void {}

  onRegister(): void {
    this.spinner.show();
    if (this.registrationForm.valid) {
      const registerData = this.registrationForm.value;
      this.newsservice.Register(registerData).subscribe(
        response => {
          console.log('Registration successful', response);
          this.registeredUsername = registerData.username;
          this.displayName = 'otp';
          this.spinner.hide();
        },
        error => {
          this.notification.showErrorNotification('failed')
          console.error('Error during registration', error);
          this.errorMessage = error.error?.message || 'provide the correct username ';
          this.spinner.hide();

        }
      );
      
    }
    else {
      this.spinner.hide(); 
    }
    
  }



  // onRegister(): void {
  //   if (this.registrationForm.valid) {
  //     const registerData = this.registrationForm.value;
  //     this.newsservice.Register(registerData).subscribe(
  //       (response) => {
  //         console.log('Registration successful', response);
  
  //         // Show success notification
  //         this.notification.showSuccessNotification('Registration successful!');
  
  //         // Set registered username and move to OTP display
  //         this.registeredUsername = registerData.username;
  //         this.displayName = 'otp';
  //       },
  //       (error) => {
  //         console.error('Error during registration', error);
  
  //         // Show error notification
  //         this.notification.showErrorNotification(
  //           error.error?.message || 'Registration failed. Please try again.'
  //         );
  
  //         // Set error message for display
  //         this.errorMessage = error.error?.message || 'Provide the correct username.';
  //       }
  //     );
  //   } else {
  //     // Form validation failed
  //     this.notification.showErrorNotification('Please fill out the form correctly.');
  //   }
  // }
  

  // errorMessage: string | null = null;

  // onVerifyOtp(): void {
  //   if (this.otpForm.valid) {
  //     const otpData = {
  //       username: this.registeredUsername,
  //       verification_otp: this.otpForm.get('verification_otp')?.value,
  //     };
  //     this.newsservice.VerifyOtp(otpData).subscribe(
  //       response => {
  //         console.log('OTP verification successful', response);
  //         this.authService.login(response.access);
  //         this.authService.setUserId(response.user_id);

  //         // Show popup with a fade-in effect
  //         this.successMessage = 'Login successful';
  //         setTimeout(() => {
  //           this.successMessage = null; // Remove the message after 3 seconds
  //           this.dialogRef.close('success'); // Close dialog if required
  //         }, 3000); // Message visible for 3 seconds
  //       },
  //       error => {
  //         console.error('Error during OTP verification', error);
  //         this.errorMessage = error.error?.message || 'Enter the correct OTP';
  //       }
  //     );
  //   }
  // }
// checking

  // onVerifyOtp(): void {
  //   if (this.otpForm.valid) {
  //     const otpData = {
  //       username: this.registeredUsername,
  //       verification_otp: this.otpForm.get('verification_otp')?.value,
  //     };
  //     this.newsservice.VerifyOtp(otpData).subscribe(
  //       response => {
  //         console.log('OTP verification successful', response);
  //         this.authService.login(response.access);
  //         this.authService.setUserId(response.user_id);
  //         this.successMessage = 'Login successful';
  //         setTimeout(() => {
  //           this.successMessage = null; // Hide the message after 3 seconds
  //           this.dialogRef.close('success'); // Close dialog after displaying the message
  //         }, 3000);
  //       },
  //       error => {
  //         console.error('Error during OTP verification', error);
  //         this.errorMessage = error.error?.message || 'Enter the correct OTP';
  //       }
  //     );
  //   }
  // }

  // onVerifyOtp(): void {
  //   if (this.otpForm.valid) {
  //     const otpData = {
  //       username: this.registeredUsername,
  //       verification_otp: this.otpForm.get('verification_otp')?.value,
  //     };
  //     this.newsservice.VerifyOtp(otpData).subscribe(
  //       response => {
  //         console.log('OTP verification successful', response);
  //         this.notification.showSuccessNotification('Login Success', '');
  //         this.authService.login(response.access);
  //         this.authService.setUserId(response.user_id)
  //         // this.router.navigate(['/home']);
  //         this.dialogRef.close('success')
          
  //       },
  //       error => {
  //         console.error('Error during OTP verification', error);
  //         this.notification.showErrorNotification('Invalid Otp');
  //         this.errorMessage = error.error?.message || 'Enter the correct OTP ';

  //       }
  //     );
  //   }
  // }


  onVerifyOtp(): void {
    if (this.otpForm.valid) {
      this.spinner.show();
      const verificationData = {
        username: this.registeredUsername,
        verification_otp: this.otpForm.value.verification_otp
      };
      this.newsservice.VerifyOtp(verificationData).subscribe(
        response => {
          console.log('OTP verified successfully', response);
          this.spinner.hide();

          this.dialogRef.close(true);
          this.notification.showSuccessNotification('Login Success', '');

          let loginRresponsees = JSON.parse(JSON.stringify(response));
          loginRresponsees?.access
          ? localStorage.setItem('token', loginRresponsees.access)
          : null;
          loginRresponsees?.refresh
          ? localStorage.setItem('refresh', loginRresponsees.refresh)
          : null;
          loginRresponsees?.user_id
          ? localStorage.setItem('user', loginRresponsees.user_id)
          : null;
          loginRresponsees?.username
          ? localStorage.setItem('username', loginRresponsees.username)
          : null;
          loginRresponsees?.is_member
          ? localStorage.setItem('is_member', loginRresponsees.is_member)
          : null;
          loginRresponsees?.profile_pic
          ? localStorage.setItem('profile_pic', loginRresponsees.profile_pic)
          : null;

          console.log("swdefg",loginRresponsees)
          if (loginRresponsees.is_member === true) {
            console.log("swdefg")
            this.newsservice.isMemberIn = true;
          }
          else{
            this.newsservice.isMemberIn = false;
          }
          // this.userService.isMemberIn = true;
          
        
 
        // this.authservice.isLoggedIn = true;
        this.authService.isLoggedIn=true
        window.location.reload();
        this.dialogRef.close()
        this.spinner.hide()

          
        
        // this.router.navigate(['/home']);
        },
        error => {
          console.error('Error verifying OTP', error);
          this.spinner.hide();
          this.notification.showErrorNotification('Invalid Otp');

          this.otpForm.markAllAsTouched();
         
        }
      );
    } else {
      // this.markAllAsTouched();
    }
  }


  showLogin(): void {
    this.displayName = 'login';
  }

  logout(): void {
    this.authService.logout();
  }



  // resendOtp(): void {
  //   const data = {
  //     username: this.registeredUsername
  //   };
  //   this.newsservice.ResendOtp(data).subscribe(
  //     response => {
  //       console.log('OTP resent successfully', response);
  //     },
  //     error => {
  //       console.error('Error resending OTP', error);
  //       this.errorMessage = error.error?.message || 'Error resending OTP. Please try again.';
  //     }
  //   );
  // }
  
  resendOtp(): void {
    this.isDisabled = true;
    this.countdown = 30;
  
    const interval = setInterval(() => {
      this.countdown--;
  
      if (this.countdown === 0) {
        clearInterval(interval);
        this.isDisabled = false;
      }
    }, 1000);
  
    const userData = {
      username: this.registeredUsername,  
    };
  
    console.log(userData, "Resend OTP Request Data");
  
    this.newsservice.ResendOtp(userData).subscribe(
      response => {
        console.log('Resend OTP successful', response);
      },
      error => {
        console.error('Resend OTP failed', error);
      }
    );
  }


  
  }
