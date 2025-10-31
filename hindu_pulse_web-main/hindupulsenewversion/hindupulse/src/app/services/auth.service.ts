import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import { LoginComponent } from '../login/login.component';
import { HttpClient } from '@angular/common/http';
import { MatDialog } from '@angular/material/dialog';
import { NewsService } from './news.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  // private readonly tokenKey = 'auth_token';
  

  // // constructor(private router: Router) {}

  // // isLoggedIn(): boolean {
  // //   return !!localStorage.getItem(this.tokenKey);
  // // }

  // login(token: string): void {
  //   localStorage.setItem(this.tokenKey, token);

  // }

  // // logout(): void {
  // //   localStorage.removeItem(this.tokenKey);
  // //   this.router.navigate(['/login']);
  // //   localStorage.clear()
  // // }

  // getToken(): string | null {
  //   return localStorage.getItem(this.tokenKey);
  // }


  // // getUserId(): string | null {
  // //   return localStorage.getItem(this.userIdKey);
  // // }


  // getUserId(): string | null {
  //   return localStorage.getItem(this.userIdKey);
  // }

  

  // setToken(token: string): void {
  //   localStorage.setItem('token', token);
  // }



  // // getUserId(): string | null {
  // //   return localStorage.getItem(this.userIdKey);
  // // }

  // setUserId(userId: string): void {
  //   localStorage.setItem(this.userIdKey, userId);
  // }
  // private userIdKey = 'user_id';


  // // private readonly profilePicKey = 'profile_pic';
  // //   // Get profile picture from localStorage
  // //   getProfilePic(): string | null {
  // //     return localStorage.getItem(this.profilePicKey);
  // //   }


  isLoggedIn = false;

  constructor(private httpClient: HttpClient,
     private router:Router,
    private dialog:MatDialog,
    private userservice:NewsService

  ) {
    let user = localStorage.getItem('user');
    this.isLoggedIn = user != null;
   }




   isLoggedInUser() {
    return this.isLoggedIn;
  }

  logout() {
    localStorage.clear();
    this.isLoggedIn = false;
    this.userservice.isMemberIn = false;

    this.router.navigate(['home'])
    localStorage.removeItem('isMemberIn');
    
  }

  showLoginModal(): void {
    this.openSignupDialog();
  }

  openSignupDialog(): void {
    const dialogRef = this.dialog.open(LoginComponent, {
      data: { displayName: 'signup' }, 
      autoFocus: false, 
      backdropClass: 'dialog-backdrop',
    });
    
    dialogRef.afterClosed().subscribe(() => {
      
    });
  }

  getCurrentUser() {
    return localStorage.getItem('user');
  }

  refreshToken(refreshToken:any) {
    return this.httpClient.post(URL + 'token/refresh', {
      refresh: refreshToken,
    });
  }





  


}
