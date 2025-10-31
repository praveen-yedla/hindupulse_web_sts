

import { Injectable, inject } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  CanActivate,
  Router,
  RouterStateSnapshot,
  UrlTree,
} from '@angular/router';
import { Observable } from 'rxjs';


import { MatDialog } from '@angular/material/dialog';

import { LoginComponent } from './login/login.component';
import { NewsService } from './services/news.service';
import { MemberProfileComponent } from './member-profile/member-profile.component';

@Injectable({
  providedIn: 'root',
})
export class LoggedinguardGuard implements CanActivate {

  // commonService = inject(CommonService);

  constructor(private router: Router, private dialog: MatDialog, private userservice:NewsService) {}

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    const user = localStorage.getItem('user');
    console.log('decfvgbn');
    if (user) {
      const ismember =this.userservice.isMemberIn
      if (ismember===false){

      }
      return true;
      
    }
    console.log('aaaaaaaaaaaaaa');
    // this.router.navigate(['home']);
    this.openSignupDialog();
    return false;
  }

  openSignupDialog(): void {
    console.log('sssssssssss');
    const dialogRef = this.dialog.open(LoginComponent, {
      data: { displayName: 'register' },
      autoFocus: false,
      backdropClass: 'dialog-backdrop',
    });

    dialogRef.afterClosed().subscribe(() => {
    });
  }

}



